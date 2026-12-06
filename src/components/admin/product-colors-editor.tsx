'use client';

import { Plus, Trash2, Check } from 'lucide-react';
import type { ProductColorInput } from '@/lib/client/admin';

export interface ColorInput {
  name: string;
  hex: string;
  imageUrl: string;
}

const PRESETS = [
  { name: 'أسود', hex: '#000000' },
  { name: 'أبيض', hex: '#FFFFFF' },
  { name: 'فضي', hex: '#C0C0C0' },
  { name: 'رمادي', hex: '#808080' },
  { name: 'ذهبي', hex: '#D4AF37' },
  { name: 'بيج', hex: '#E8DCC4' },
  { name: 'أحمر', hex: '#DC2626' },
  { name: 'أزرق', hex: '#2563EB' },
  { name: 'أخضر', hex: '#16A34A' },
  { name: 'وردي', hex: '#EC4899' },
];

/** The colors as the API takes them, or the message to show when one is incomplete. */
export function colorsPayload(colors: ColorInput[]): { colors: ProductColorInput[] } | { error: string } {
  if (colors.some((c) => !c.name.trim())) return { error: 'يرجى إدخال اسم لكل لون' };
  const names = colors.map((c) => c.name.trim().toLowerCase());
  if (new Set(names).size !== names.length) return { error: 'لا يمكن تكرار اسم اللون' };
  return {
    colors: colors.map((c, idx) => ({
      name: c.name.trim(),
      hex: c.hex,
      imageUrl: c.imageUrl || undefined,
      position: idx,
    })),
  };
}

export default function ProductColorsEditor({
  colors,
  onChange,
  imageUrls,
}: {
  colors: ColorInput[];
  onChange: (colors: ColorInput[]) => void;
  imageUrls: string[];
}) {
  const update = (index: number, patch: Partial<ColorInput>) =>
    onChange(colors.map((c, i) => (i === index ? { ...c, ...patch } : c)));

  const unusedPresets = PRESETS.filter(
    (p) => !colors.some((c) => c.name.trim() === p.name)
  );

  return (
    <section className="bg-card border border-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-bold text-foreground">الألوان</h2>
        <button
          type="button"
          onClick={() => onChange([...colors, { name: '', hex: '#000000', imageUrl: '' }])}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/10 transition"
        >
          <Plus size={14} />
          إضافة لون
        </button>
      </div>
      <p className="text-[11px] text-muted-foreground mb-4">
        إذا أضفت أكثر من لون، سيُطلب من الزبون اختيار اللون قبل إضافة المنتج للسلة. اربط كل لون بصورته ليتم عرضها عند اختياره.
      </p>

      {unusedPresets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {unusedPresets.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => onChange([...colors, { name: p.name, hex: p.hex, imageUrl: '' }])}
              className="inline-flex items-center gap-1.5 ps-1.5 pe-2.5 py-1 text-xs border border-border rounded-full hover:border-primary/50 transition"
            >
              <span className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: p.hex }} />
              {p.name}
            </button>
          ))}
        </div>
      )}

      {colors.length === 0 ? (
        <p className="text-center py-4 text-sm text-muted-foreground">لم يتم إضافة ألوان (المنتج بلون واحد)</p>
      ) : (
        <div className="space-y-3">
          {colors.map((color, idx) => (
            <div key={idx} className="p-3 border border-border rounded-xl bg-background">
              <div className="flex items-center gap-3">
                <label
                  className="relative w-10 h-10 rounded-full border border-border cursor-pointer shrink-0 overflow-hidden"
                  style={{ backgroundColor: color.hex }}
                  title="اختر درجة اللون"
                >
                  <input
                    type="color"
                    value={color.hex}
                    onChange={(e) => update(idx, { hex: e.target.value.toUpperCase() })}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </label>
                <input
                  type="text"
                  value={color.name}
                  onChange={(e) => update(idx, { name: e.target.value })}
                  placeholder="اسم اللون (مثل: أسود)"
                  className="flex-1 px-3 py-2 border border-border rounded-lg bg-background text-foreground outline-none focus:border-primary transition text-sm"
                  maxLength={50}
                />
                <span className="text-[11px] text-muted-foreground font-mono hidden sm:inline" dir="ltr">{color.hex}</span>
                <button
                  type="button"
                  onClick={() => onChange(colors.filter((_, i) => i !== idx))}
                  className="p-1.5 text-muted-foreground hover:text-red-500 transition shrink-0"
                  title="حذف اللون"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="mt-3">
                <p className="text-[11px] text-muted-foreground mb-1.5">الصورة المرتبطة (اختياري):</p>
                {imageUrls.length === 0 ? (
                  <p className="text-[11px] text-muted-foreground/70">ارفع صور المنتج أولاً في قسم الصور لربطها بالألوان</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {imageUrls.map((url) => {
                      const selected = color.imageUrl === url;
                      return (
                        <button
                          key={url}
                          type="button"
                          onClick={() => update(idx, { imageUrl: selected ? '' : url })}
                          className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition ${
                            selected ? 'border-primary' : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          {selected && (
                            <span className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                              <Check size={16} className="text-white" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export const NEURAL_ICON_VIEW_BOX = '0 0 24 24' as const;
export const NEURAL_ICON_STROKE_WIDTH = 1.75 as const;

export type NeuralIconCategory =
  | 'action'
  | 'commerce'
  | 'communication'
  | 'file'
  | 'media'
  | 'navigation'
  | 'status'
  | 'system';
export type NeuralIconVariant = 'outline' | 'filled';
export type NeuralIconStroke = 'none' | 'currentColor';

type ShapeGeometry =
  | { readonly tag: 'path'; readonly d: string }
  | {
      readonly tag: 'circle';
      readonly cx: number;
      readonly cy: number;
      readonly r: number;
    }
  | {
      readonly tag: 'rect';
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
      readonly rx?: number;
    };

export type NeuralIconElement = ShapeGeometry & {
  readonly fill: NeuralIconStroke;
  readonly stroke: NeuralIconStroke;
  readonly strokeWidth?: number;
  readonly linecap?: 'round';
  readonly fillRule?: 'nonzero' | 'evenodd';
};

export interface NeuralIconDefinition {
  readonly name: string;
  readonly family: string;
  readonly category: NeuralIconCategory;
  readonly tags: readonly string[];
  readonly variant: NeuralIconVariant;
  readonly stroke?: NeuralIconStroke;
  /** Exact primitives when conversion to outline paths alters rasterization. */
  readonly elements?: readonly NeuralIconElement[];
  /** Places native path coordinates on the shared 24-unit canvas. */
  readonly transform?: string;
  readonly fillRule?: 'nonzero' | 'evenodd';
  readonly separatePaths?: boolean;
  readonly viewBox: typeof NEURAL_ICON_VIEW_BOX;
  readonly paths: readonly string[];
}

type NeuralIconInput = Omit<
  NeuralIconDefinition,
  'family' | 'viewBox' | 'variant'
> & {
  readonly variant?: NeuralIconVariant;
};

type IconFamily<T extends NeuralIconInput> = T['variant'] extends 'filled'
  ? T['name'] extends `${infer Family}-filled`
    ? Family
    : T['name']
  : T['name'];

export function defineIcon<const T extends NeuralIconInput>(
  definition: T,
): Readonly<
  Omit<T, 'tags' | 'paths' | 'variant'> & {
    family: IconFamily<T>;
    tags: Readonly<T['tags']>;
    paths: Readonly<T['paths']>;
    variant: NeuralIconVariant;
    viewBox: typeof NEURAL_ICON_VIEW_BOX;
  }
> {
  return Object.freeze({
    ...definition,
    ...(definition.elements
      ? {
          elements: Object.freeze(
            definition.elements.map((element) => Object.freeze({ ...element })),
          ),
        }
      : {}),
    family: (definition.variant === 'filled' &&
    definition.name.endsWith('-filled')
      ? definition.name.slice(0, -'-filled'.length)
      : definition.name) as IconFamily<T>,
    tags: Object.freeze([...definition.tags]),
    paths: Object.freeze([...definition.paths]),
    variant: definition.variant ?? 'outline',
    viewBox: NEURAL_ICON_VIEW_BOX,
  }) as Readonly<
    Omit<T, 'tags' | 'paths' | 'variant'> & {
      family: IconFamily<T>;
      tags: Readonly<T['tags']>;
      paths: Readonly<T['paths']>;
      variant: NeuralIconVariant;
      viewBox: typeof NEURAL_ICON_VIEW_BOX;
    }
  >;
}

// Type declarations for @google/model-viewer web component
declare namespace JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src?: string;
        alt?: string;
        ar?: boolean | string;
        "ar-modes"?: string;
        "ar-scale"?: string;
        "ar-placement"?: string;
        "camera-controls"?: boolean | string;
        "auto-rotate"?: boolean | string;
        "auto-rotate-delay"?: number;
        "rotation-per-second"?: string;
        "shadow-intensity"?: string | number;
        "shadow-softness"?: string | number;
        "environment-image"?: string;
        "skybox-image"?: string;
        exposure?: string | number;
        "ios-src"?: string;
        poster?: string;
        loading?: string;
        reveal?: string;
        "interaction-prompt"?: string;
        "disable-zoom"?: boolean | string;
        "field-of-view"?: string;
        "min-field-of-view"?: string;
        "max-field-of-view"?: string;
        "camera-orbit"?: string;
        "min-camera-orbit"?: string;
        "max-camera-orbit"?: string;
        "touch-action"?: string;
        "orbit-sensitivity"?: number;
        style?: React.CSSProperties;
        className?: string;
        id?: string;
      },
      HTMLElement
    >;
  }
}

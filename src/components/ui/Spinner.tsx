interface Props {
  h?: number;
  w?: number;
  borderColor?: string;
  borderWidth?: number;
  color?: string;
}

const Spinner = ({
  h = 12,
  w = 12,
  borderColor = "muted",
  color = "primary",
  borderWidth = 4,
}: Props) => {
  return (
    <span
      role="status"
      aria-label="Loading"
      className="inline-block animate-spin rounded-full"
      style={{
        height: `${h * 0.25}rem`,
        width: `${w * 0.25}rem`,
        borderWidth: `${borderWidth}px`,
        borderStyle: "solid",
        borderColor: `var(--${borderColor})`,
        borderTopColor: `var(--${color})`,
      }}
    />
  );
};

export default Spinner;
const format = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });

export function PostDate({ value }: { value: string }) {
  return <time dateTime={value}>{format.format(new Date(value))}</time>;
}

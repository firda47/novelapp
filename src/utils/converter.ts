export function nullToUndefined<T>(obj: T): T {
  if (obj === null) return undefined as any;
  if (Array.isArray(obj)) {
    return obj.map(nullToUndefined) as any;
  }
  if (typeof obj === "object") {
    const newObj: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const value = (obj as any)[key];
        newObj[key] = value === null ? undefined : nullToUndefined(value);
      }
    }
    return newObj;
  }
  return obj;
}

export function toNumber(value: string | number): number {
  return typeof value === "string" ? Number(value) : value;
}

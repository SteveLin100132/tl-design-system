export type DtcgToken = {
  $value: string | number;
  $type: string;
  $description?: string;
};

export type DtcgTokenGroup = {
  $type?: string;
  [key: string]: DtcgToken | DtcgTokenGroup | string | undefined;
};

export type TokenSchema = {
  $version: string;
  [key: string]: DtcgTokenGroup | string;
};

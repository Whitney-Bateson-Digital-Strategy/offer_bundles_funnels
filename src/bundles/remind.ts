import { settings as s } from "./current";
// The reminder box needs a Kit form behind it. It still shows in the preview so people can review it.
export const isPreview = import.meta.env.PUBLIC_PREVIEW === "1";
export const showRemind = Boolean(s.forms.remind) || isPreview;

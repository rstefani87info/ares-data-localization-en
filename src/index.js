 
import {
  DEFAULT_DATE_FORMAT,
  DEFAULT_TIME_FORMAT,
  DEFAULT_TIME_FORMAT_TO_SECONDS,
} from "@ares/data-localization-locales";

export const EN_US_DATE_FORMAT = "MM/dd/yyyy";

export const EN_TIME_FORMAT = "hh:mm A";

export const EN_TIME_FORMAT_TO_SECONDS = "hh:mm:ss A";

export const LANGUAGE_CODES = {
  enUS: ["en-US", "en"],
  enGB: ["en-GB", "en"],
};

export const COUNTRY_CODES = {
  US: {
    nameKey: "counties.name.us",
    languages: LANGUAGE_CODES.enUS,
    timeFormat: [EN_TIME_FORMAT, DEFAULT_TIME_FORMAT],
    dateFormat: [EN_US_DATE_FORMAT, DEFAULT_DATE_FORMAT],
    timeFormatToSeconds: [
      EN_TIME_FORMAT_TO_SECONDS,
      DEFAULT_TIME_FORMAT_TO_SECONDS,
    ],
  },
  GB: {
    nameKey: "counties.name.gb",
    languages: LANGUAGE_CODES.enGB,
    timeFormat: [DEFAULT_TIME_FORMAT],
    dateFormat: [DEFAULT_DATE_FORMAT],
    timeFormatToSeconds: [DEFAULT_TIME_FORMAT_TO_SECONDS],
  },
};

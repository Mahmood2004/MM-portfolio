import lmsAssignmentsLarge from "../assets/images/lms-assignments-1600.webp";
import lmsAssignmentsSmall from "../assets/images/lms-assignments-800.webp";
import lmsAssistantLarge from "../assets/images/lms-assistant-1600.webp";
import lmsAssistantSmall from "../assets/images/lms-assistant-800.webp";
import lmsAttendanceLarge from "../assets/images/lms-attendance-1600.webp";
import lmsAttendanceSmall from "../assets/images/lms-attendance-800.webp";
import lmsPhoneSmall from "../assets/images/lms-phone-390.webp";
import lmsPhoneLarge from "../assets/images/lms-phone-780.webp";
import nexPayAssistantLarge from "../assets/images/nexpay-assistant-1320.webp";
import nexPayAssistantSmall from "../assets/images/nexpay-assistant-800.webp";
import nexPayDashboardLarge from "../assets/images/nexpay-dashboard-1600.webp";
import nexPayDashboardSmall from "../assets/images/nexpay-dashboard-800.webp";
import nexPayExchangeLarge from "../assets/images/nexpay-exchange-1035.webp";
import nexPayExchangeSmall from "../assets/images/nexpay-exchange-640.webp";
import nexPaySendLarge from "../assets/images/nexpay-send-1035.webp";
import nexPaySendSmall from "../assets/images/nexpay-send-640.webp";
import wardrobeSmall from "../assets/images/wardrobe-640.webp";
import wardrobeLarge from "../assets/images/wardrobe-974.webp";

/** The two sizes of a screenshot, and how wide it is shown on a large screen. */
function screenshot(small, smallWidth, large, [width, height], shownWidth) {
  return {
    src: large,
    srcSet: `${small} ${smallWidth}w, ${large} ${width}w`,
    sizes: `(max-width: 760px) calc(100vw - 78px), (max-width: 1440px) ${Math.ceil(shownWidth / 14.4)}vw, ${shownWidth}px`,
    // The smaller file is rounded to whole pixels, so the shape comes from the larger one.
    ratio: `${width} / ${height}`,
  };
}

export const nexPay = {
  dashboard: screenshot(nexPayDashboardSmall, 800, nexPayDashboardLarge, [1600, 663], 1192),
  send: screenshot(nexPaySendSmall, 640, nexPaySendLarge, [1035, 790], 684),
  exchange: screenshot(nexPayExchangeSmall, 640, nexPayExchangeLarge, [1035, 525], 481),
  assistant: screenshot(nexPayAssistantSmall, 800, nexPayAssistantLarge, [1320, 689], 1192),
};

export const lms = {
  assignments: screenshot(lmsAssignmentsSmall, 800, lmsAssignmentsLarge, [1600, 891], 1296),
  attendance: screenshot(lmsAttendanceSmall, 800, lmsAttendanceLarge, [1600, 956], 855),
  phone: {
    ...screenshot(lmsPhoneSmall, 390, lmsPhoneLarge, [780, 1688], 300),
    // Hardly gets smaller on narrower screens.
    sizes: "300px",
  },
  assistant: screenshot(lmsAssistantSmall, 800, lmsAssistantLarge, [1600, 956], 1296),
};

export const wardrobe = {
  fittingRoom: screenshot(wardrobeSmall, 640, wardrobeLarge, [974, 448], 855),
};

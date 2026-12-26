// The four words as grids of cells, row by row. Each hex digit holds four cells.
// UI is 64 cells wide and 64 high, API 80 by 64, DB and AI 64 by 80.

function unpack(hex, width) {
  const digits = width / 4;
  const rows = [];
  for (let i = 0; i < hex.length; i += digits) {
    const row = hex.slice(i, i + digits);
    rows.push([...row].flatMap((digit) => [8, 4, 2, 1].map((bit) => (parseInt(digit, 16) & bit) > 0)));
  }
  return rows;
}

export const ui = unpack(
    "ffe007ff0fffffffffe007ff0fffffffffe007ff0fffffffffe007ff0fffffffffe007ff0fffffff" +
    "ffe007ff0fffffffffe007ff0fffffffffe007ff0fffffffffe007ff0fffffffffe007ff0fffffff" +
    "ffe007ff0fffffffffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00ffe007ff000fff00" +
    "ffe007ff000fff00fff00fff000fff00fff81fff000fff00ffffffff0fffffff7ffffffe0fffffff" +
    "7ffffffe0fffffff3ffffffc0fffffff3ffffffc0fffffff1ffffff80fffffff0ffffff00fffffff" +
    "07ffffe00fffffff03ffffc00fffffff00ffff000fffffff003ffc000fffffff",
  64,
);

export const api = unpack(
    "003ff8007fffc003ffff003ff8007ffff003ffff003ffc007ffffc03ffff007ffc007ffffe03ffff" +
    "007ffc007fffff03ffff007ffc007fffff83ffff007ffc007fffff83ffff007ffc007fffffc3ffff" +
    "007ffc007fffffc3ffff007ffe007fe0ffe3ffff00fffe007fe07fe03ff000fffe007fe07fe03ff0" +
    "00fffe007fe07fe03ff000fffe007fe07fe03ff000fffe007fe07fe03ff000ffff007fe07fe03ff0" +
    "01feff007fe07fe03ff001feff007fe07fe03ff001feff007fe07fe03ff001feff007fe07fe03ff0" +
    "01feff007fe07fe03ff001fe7f007fe07fe03ff003fc7f807fe07fe03ff003fc7f807fe07fe03ff0" +
    "03fc7f807fe07fe03ff003fc7f807fe07fe03ff003fc7f807fe07fe03ff003fc7f807fe07fe03ff0" +
    "03fc7fc07fe07fe03ff007fc3fc07fe0ffe03ff007f83fc07fffffc03ff007f83fc07fffffc03ff0" +
    "07f83fc07fffff803ff007f83fc07fffff803ff007f83fe07fffff003ff00ff83fe07ffffe003ff0" +
    "0ff83fe07ffffc003ff00ff81fe07ffff0003ff00ff01fe07fffc0003ff00ff01fe07fe000003ff0" +
    "0ff01fe07fe000003ff00ffffff07fe000003ff01ffffff07fe000003ff01ffffff07fe000003ff0" +
    "1ffffff07fe000003ff01ffffff07fe000003ff01ffffff07fe000003ff01ffffff87fe000003ff0" +
    "3ffffff87fe000003ff03fe00ff87fe000003ff03fe00ff87fe000003ff03fe00ff87fe000003ff0" +
    "3fe007f87fe000003ff03fc007f87fe000003ff07fc007fc7fe00003ffff7fc007fc7fe00003ffff" +
    "7fc007fc7fe00003ffff7fc007fc7fe00003ffff7fc007fc7fe00003ffff7fc007fc7fe00003ffff" +
    "7fc003fe7fe00003ffffff8003fe7fe00003ffffff8003fe7fe00003ffffff8003fe7fe00003ffff",
  80,
);

export const db = unpack(
    "fffff0000ffffc00fffffe000fffff00ffffff800fffffc0ffffffc00fffffe0ffffffe00ffffff0" +
    "fffffff00ffffff8fffffff80ffffffcfffffffc0ffffffcfffffffc0ffffffefffffffe0ffffffe" +
    "fffffffe0fffffffffe03ffe0ffc0fffffe00fff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ff" +
    "ffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ff" +
    "ffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ff" +
    "ffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ff" +
    "ffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc07ffffe007ff0ffc0ffe" +
    "ffe007ff0ffffffeffe007ff0ffffffcffe007ff0ffffffcffe007ff0ffffff8ffe007ff0ffffff0" +
    "ffe007ff0fffffe0ffe007ff0fffffc0ffe007ff0fffffe0ffe007ff0ffffff0ffe007ff0ffffff8" +
    "ffe007ff0ffffff8ffe007ff0ffc0ffcffe007ff0ffc0ffcffe007ff0ffc0ffcffe007ff0ffc0ffc" +
    "ffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffe" +
    "ffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffe" +
    "ffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffeffe007ff0ffc0ffe" +
    "ffe007ff0ffc0ffeffe007ff0ffc0ffeffe00fff0ffc0ffeffe03ffe0ffc0ffcfffffffe0ffffffc" +
    "fffffffe0ffffffcfffffffc0ffffffcfffffffc0ffffff8fffffff80ffffff8fffffff00ffffff0" +
    "ffffffe00fffffe0ffffffc00fffffc0ffffff800fffff80fffffe000fffff00fffff0000ffff800",
  64,
);

export const ai = unpack(
    "003ffe000fffffff003fff000fffffff003fff000fffffff003fff000fffffff003fff000fffffff" +
    "003fff000fffffff007fff000fffffff007fff000fffffff007fff000fffffff007fff800fffffff" +
    "007fff800fffffff007fff80000fff00007fff80000fff0000ffff80000fff0000ffff80000fff00" +
    "00ffff80000fff0000ffff80000fff0000ffffc0000fff0000ffffc0000fff0000ffffc0000fff00" +
    "00ffffc0000fff0001ff7fc0000fff0001ff7fc0000fff0001ff7fc0000fff0001ff3fe0000fff00" +
    "01ff3fe0000fff0001ff3fe0000fff0001ff3fe0000fff0003ff3fe0000fff0003ff3fe0000fff00" +
    "03fe3fe0000fff0003fe3fe0000fff0003fe3ff0000fff0003fe3ff0000fff0003fe1ff0000fff00" +
    "07fe1ff0000fff0007fe1ff0000fff0007fe1ff0000fff0007fe1ff0000fff0007fc1ff0000fff00" +
    "07fc1ff8000fff0007fc1ff8000fff0007fc1ff8000fff000ffc0ff8000fff000ffc0ff8000fff00" +
    "0ffc0ff8000fff000ffc0ff8000fff000ffc0ff8000fff000ffc0ffc000fff000ff80ffc000fff00" +
    "1ff80ffc000fff001ffffffc000fff001ffffffc000fff001ffffffc000fff001ffffffc000fff00" +
    "1ffffffc000fff001ffffffe000fff001ffffffe000fff003ffffffe000fff003ffffffe000fff00" +
    "3ffffffe000fff003ff007fe000fff003ff003fe000fff003ff003ff000fff003ff003ff000fff00" +
    "7ff003ff000fff007ff003ff000fff007fe003ff000fff007fe003ff000fff007fe003ff0fffffff" +
    "7fe003ff0fffffff7fe001ff8fffffff7fe001ff8fffffffffe001ff8fffffffffe001ff8fffffff" +
    "ffe001ff8fffffffffe001ff8fffffffffc001ff8fffffffffc001ff8fffffffffc001ffcfffffff",
  64,
);

import liveMap from "@/assets/img/map_layouts/live-map.webp"
import mainMap from "~/assets/img/map_layouts/atlas-new/main.webp"
import leftSection from "~/assets/img/map_layouts/atlas-new/left.webp"
import vvipSection from "~/assets/img/map_layouts/atlas-new/vvip.webp"
// import backstageSection from "~/assets/img/map_layouts/atlas-new/backstage.webp";
import midSection from "~/assets/img/map_layouts/atlas-new/mid.webp"
import rightSection from "~/assets/img/map_layouts/atlas-new/right.webp"
import slidingSection from "~/assets/img/map_layouts/atlas-new/sliding.webp"
import poolbarSection from "~/assets/img/map_layouts/atlas-new/poolbar.webp"

import { Layout, Map, MapAction } from "../types/Map"
import { TABLE_MAP_STATUS } from "../types/Reservation"

export default <Layout[]>[
  {
    id: 0,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 1, // left
        coordinates: [55, 742, 130, 950, 472, 829, 375, 648],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Left Section",
      },
      {
        tableId: 2, // middle
        coordinates: [
          408, 647, 505, 823, 964, 727, 949, 706, 905, 697, 921, 660, 811, 530,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Mid Section",
      },
      {
        tableId: 3, // backstage
        coordinates: [922, 687, 974, 589, 1100, 618, 1058, 717],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Backstage",
      },
      {
        tableId: 4, // vvip
        coordinates: [822, 517, 882, 594, 1033, 544, 966, 474],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "V V I P",
      },
      {
        tableId: 5, // right
        coordinates: [
          1040, 468, 1502, 469, 1548, 671, 1479, 670, 1143, 709, 1093, 650,
          1113, 606, 1040, 591,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Right Section",
      },
      {
        tableId: 6, // sliding
        coordinates: [
          1365, 291, 1383, 387, 1413, 440, 1483, 466, 1580, 467, 1526, 289,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Sliding Pool",
      },
      {
        tableId: 7, // poolbar
        coordinates: [1581, 586, 1608, 677, 1905, 678, 1864, 586],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Poolbar Section",
      },
    ],
    background: mainMap,
    isDefault: true,
  },
  {
    id: 1,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 2724, // LVIP
        coordinates: [
          585, 214, 583, 272, 583, 304, 1508, 263, 1512, 233, 1486, 178,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: <Map[]>[
          {
            tableId: 22956, // LVIP-1
            coordinates: [585, 214, 583, 272, 584, 304, 755, 297, 750, 209],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22959, // LVIP-2
            coordinates: [750, 208, 754, 297, 921, 290, 922, 258, 915, 202],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22962, // LVIP-3
            coordinates: [962, 199, 972, 285, 1134, 279, 1135, 249, 1119, 193],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22965, // LVIP-4
            coordinates: [
              1165, 191, 1183, 277, 1346, 270, 1348, 241, 1326, 184,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22968, // LVIP-5
            coordinates: [
              1325, 183, 1348, 240, 1345, 269, 1508, 263, 1512, 233, 1486, 178,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
        // area: "LVIP",
      },
      {
        tableId: 2727, // LS MIDDLE
        coordinates: [
          342, 470, 317, 615, 430, 615, 438, 555, 443, 536, 480, 535, 1662, 489,
          1633, 420,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: <Map[]>[
          {
            tableId: 22971, // LS-1
            coordinates: [490, 465, 480, 535, 583, 531, 589, 461],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22974, // LS-2
            coordinates: [624, 458, 619, 531, 721, 526, 722, 456],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22977, // LS-3
            coordinates: [757, 455, 757, 523, 857, 519, 855, 452],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22980, // LS-4
            coordinates: [890, 450, 891, 517, 992, 513, 986, 446],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22983, // LS-5
            coordinates: [1021, 444, 1026, 513, 1124, 509, 1117, 440],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22986, // LS-6
            coordinates: [1147, 440, 1157, 506, 1261, 502, 1244, 434],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22989, // LS-7
            coordinates: [1276, 434, 1296, 501, 1398, 497, 1375, 430],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22992, // LS-8
            coordinates: [1405, 431, 1428, 496, 1528, 493, 1504, 426],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 22995, // LS-9
            coordinates: [1531, 424, 1561, 491, 1662, 489, 1633, 420],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23025, // LS-19
            coordinates: [342, 450, 330, 540, 443, 536, 451, 444],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23028, // LS-20
            coordinates: [329, 561, 317, 651, 430, 647, 438, 555],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
        // area: "LS MIDDLE",
      },
      {
        tableId: 2751, // LS BOTTOM
        coordinates: [
          316, 636, 304, 766, 267, 986, 390, 980, 405, 873, 417, 762, 420, 730,
          1846, 650, 1811, 573, 499, 627,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: <Map[]>[
          {
            tableId: 22998, // LS-10
            coordinates: [499, 627, 486, 710, 603, 705, 605, 623],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23001, // LS-11
            coordinates: [654, 623, 651, 706, 758, 700, 758, 619],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23004, // LS-12
            coordinates: [808, 615, 808, 697, 918, 690, 913, 612],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23007, // LS-13
            coordinates: [960, 609, 965, 691, 1075, 684, 1065, 605],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23010, // LS-14
            coordinates: [1107, 604, 1122, 683, 1233, 678, 1213, 598],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23013, // LS-15
            coordinates: [1258, 597, 1278, 675, 1386, 670, 1365, 592],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23016, // LS-16
            coordinates: [1405, 589, 1430, 666, 1541, 662, 1513, 585],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23019, // LS-17
            coordinates: [1550, 585, 1582, 659, 1698, 655, 1663, 581],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23022, // LS-18
            coordinates: [1697, 578, 1735, 651, 1846, 650, 1811, 573],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23031, // LS-21
            coordinates: [316, 676, 304, 766, 417, 762, 425, 670],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 35272, // LS-22
            coordinates: [301, 774, 288, 870, 407, 866, 415, 768],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 35275, // LS-23
            coordinates: [283, 879, 267, 986, 390, 980, 405, 873],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
        // area: "LS BOTTOM",
      },
    ],
    background: leftSection,
  },
  {
    id: 2,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 3022, // MVIP RIGHT
        coordinates: [
          215, 350, 204, 403, 210, 430, 931, 379, 932, 355, 922, 304,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MVIP RIGHT",
        tableList: <Map[]>[
          {
            tableId: 23034, // MVIP-1
            coordinates: [215, 350, 204, 403, 210, 430, 369, 418, 371, 341],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23037, // MVIP-2
            coordinates: [
              413, 338, 408, 390, 413, 417, 575, 405, 573, 380, 572, 329,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23040, // MVIP-3
            coordinates: [573, 327, 574, 379, 576, 404, 736, 395, 729, 319],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23043, // MVIP-4
            coordinates: [767, 314, 773, 389, 931, 379, 932, 355, 922, 304],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2730, // MVIP LEFT
        coordinates: [
          923, 304, 933, 355, 932, 380, 1612, 336, 1615, 309, 1588, 262,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MVIP LEFT",
        tableList: <Map[]>[
          {
            tableId: 23046, // MVIP-5
            coordinates: [
              923, 304, 933, 355, 932, 380, 1087, 370, 1089, 343, 1073, 294,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23049, // MVIP-6
            coordinates: [
              1112, 293, 1127, 342, 1127, 366, 1280, 357, 1281, 332, 1263, 283,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23052, // MVIP-7
            coordinates: [
              1264, 284, 1282, 333, 1281, 358, 1431, 349, 1434, 322, 1411, 275,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23055, // MVIP-8
            coordinates: [
              1446, 272, 1467, 344, 1612, 336, 1615, 309, 1588, 262,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      // MID DAYBED
      {
        tableId: 2736, // MS FLOOR 3
        coordinates: [
          96, 578, 84, 720, 999, 659, 990, 598, 1036, 579, 1027, 521,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MS FLOOR 3",
        tableList: <Map[]>[
          {
            tableId: 23067, // MS-1
            coordinates: [
              181, 578, 171, 616, 178, 639, 260, 634, 268, 591, 264, 573,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23070, // MS-2
            coordinates: [
              337, 567, 331, 605, 337, 626, 417, 621, 422, 577, 419, 561,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23073, // MS-3
            coordinates: [492, 557, 490, 598, 493, 616, 573, 611, 573, 553],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23076, // MS-4
            coordinates: [646, 546, 648, 604, 730, 600, 727, 541],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23079, // MS-5
            coordinates: [800, 534, 807, 590, 888, 587, 879, 528],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23082, // MS-6
            coordinates: [946, 527, 956, 583, 1036, 579, 1027, 521],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23103, // MS-13
            coordinates: [
              96, 664, 84, 705, 91, 728, 176, 721, 188, 675, 182, 657,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23106, // MS-14
            coordinates: [
              211, 655, 201, 697, 208, 719, 295, 713, 302, 666, 296, 649,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23109, // MS-15
            coordinates: [
              330, 646, 323, 688, 330, 709, 415, 704, 420, 655, 414, 640,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23112, // MS-16
            coordinates: [
              449, 637, 445, 678, 452, 700, 535, 694, 538, 648, 534, 631,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23115, // MS-17
            coordinates: [565, 629, 566, 692, 652, 687, 650, 624],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23118, // MS-18
            coordinates: [682, 622, 685, 684, 770, 679, 766, 616],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23121, // MS-19
            coordinates: [795, 613, 802, 674, 887, 669, 879, 608],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23124, // MS-20
            coordinates: [909, 604, 918, 664, 999, 659, 990, 598],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2799, // MS FLOOR 2
        coordinates: [
          1021, 597, 1018, 613, 1032, 657, 1664, 610, 1665, 586, 1647, 552,
          1624, 534, 1625, 511, 1608, 478, 1097, 514, 1095, 537, 1108, 571,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MS FLOOR 2",
        tableList: <Map[]>[
          {
            tableId: 23637, // MS-7
            coordinates: [
              1097, 514, 1095, 537, 1108, 571, 1184, 567, 1185, 543, 1173, 510,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23634, // MS-8
            coordinates: [
              1244, 502, 1244, 520, 1257, 558, 1332, 553, 1334, 530, 1320, 497,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23628, // MS-9
            coordinates: [
              1385, 494, 1382, 511, 1401, 549, 1474, 544, 1477, 522, 1461, 488,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23631, // MS-10
            coordinates: [
              1530, 484, 1529, 502, 1550, 539, 1624, 534, 1625, 511, 1608, 478,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23835, // MS-21
            coordinates: [
              1021, 597, 1018, 613, 1032, 657, 1112, 652, 1112, 625, 1102, 590,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23832, // MS-22
            coordinates: [
              1129, 590, 1129, 608, 1143, 649, 1221, 645, 1222, 619, 1209, 583,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23829, // MS-23
            coordinates: [
              1242, 581, 1239, 598, 1256, 641, 1333, 636, 1335, 611, 1322, 576,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23826, // MS-24
            coordinates: [
              1351, 572, 1348, 592, 1368, 632, 1444, 627, 1446, 602, 1431, 567,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23823, // MS-25
            coordinates: [
              1458, 565, 1458, 582, 1477, 623, 1554, 619, 1555, 594, 1538, 560,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23433, // MS-26
            coordinates: [
              1568, 556, 1566, 572, 1589, 615, 1664, 610, 1665, 586, 1647, 552,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 3019, // MS FLOOR 1
        coordinates: [
          1675, 548, 1671, 566, 1696, 606, 1772, 602, 1803, 597, 1877, 592,
          1880, 569, 1858, 535, 1765, 524, 1769, 502, 1749, 469, 1673, 473,
          1671, 491, 1695, 529,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MS FLOOR 1",
        tableList: [
          {
            tableId: 23430, // MS-11
            coordinates: [
              1673, 473, 1671, 491, 1695, 529, 1765, 524, 1769, 502, 1749, 469,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          }, // 12 skip, table tidak ada
          {
            tableId: 23436, // MS-27
            coordinates: [
              1675, 548, 1671, 566, 1696, 606, 1772, 602, 1774, 577, 1753, 542,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23439, // MS-28
            coordinates: [
              1780, 540, 1777, 556, 1803, 597, 1877, 592, 1880, 569, 1858, 535,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2739, // MS POOL
        coordinates: [
          128, 773, 100, 916, 1717, 777, 1686, 716, 1611, 707, 1586, 651,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MS POOL",
        tableList: <Map[]>[
          {
            tableId: 23151, // MS-29
            coordinates: [128, 773, 113, 836, 226, 829, 238, 767],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23154, // MS-30
            coordinates: [259, 762, 247, 823, 359, 817, 368, 756],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23157, // MS-31
            coordinates: [386, 752, 380, 812, 489, 805, 494, 745],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23160, // MS-32
            coordinates: [514, 740, 510, 800, 621, 794, 621, 733],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23163, // MS-33
            coordinates: [639, 728, 641, 789, 748, 782, 745, 721],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23166, // MS-34
            coordinates: [761, 719, 765, 778, 873, 772, 866, 713],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23169, // MS-35
            coordinates: [889, 709, 896, 769, 1001, 762, 993, 703],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24018, // MS-36
            coordinates: [1010, 699, 1019, 758, 1126, 751, 1112, 693],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24021, // MS-37
            coordinates: [1130, 690, 1143, 748, 1248, 741, 1231, 683],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24024, // MS-38
            coordinates: [1249, 680, 1266, 738, 1369, 731, 1350, 673],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24027, // MS-39
            coordinates: [1368, 668, 1388, 724, 1491, 717, 1470, 661],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23442, // MS-40
            coordinates: [1486, 658, 1510, 713, 1611, 707, 1586, 651],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23193, // MS-43
            coordinates: [190, 845, 176, 910, 293, 904, 303, 837],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23196, // MS-44
            coordinates: [321, 834, 312, 899, 428, 892, 434, 827],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23199, // MS-45
            coordinates: [455, 821, 450, 887, 564, 880, 566, 813],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23202, // MS-46
            coordinates: [584, 809, 582, 875, 697, 867, 694, 802],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23205, // MS-47
            coordinates: [715, 800, 717, 864, 828, 856, 823, 792],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23208, // MS-48
            coordinates: [841, 787, 847, 852, 957, 844, 949, 780],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23211, // MS-49
            coordinates: [969, 778, 979, 840, 1089, 833, 1076, 771],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24030, // MS-50
            coordinates: [1096, 767, 1109, 830, 1217, 822, 1201, 760],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24033, // MS-51
            coordinates: [1218, 757, 1235, 818, 1344, 811, 1324, 749],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24036, // MS-52
            coordinates: [1340, 746, 1362, 807, 1470, 801, 1446, 739],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24039, // MS-53
            coordinates: [1465, 735, 1488, 796, 1596, 790, 1568, 728],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23451, // MS-54
            coordinates: [1584, 724, 1610, 783, 1717, 777, 1686, 716],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2802, // MS POOL STAGE
        coordinates: [
          1599, 649, 1625, 698, 1703, 715, 1733, 775, 1840, 767, 1806, 707,
          1846, 688, 1815, 633,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MS POOL STAGE",
        tableList: <Map[]>[
          {
            tableId: 23445, // MS-41
            coordinates: [1599, 649, 1625, 704, 1726, 698, 1699, 642],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23448, // MS-42
            coordinates: [1717, 641, 1746, 694, 1846, 688, 1815, 633],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },

          {
            tableId: 23454, // MS-55
            coordinates: [1703, 715, 1733, 773, 1840, 767, 1806, 707],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
    ],
    background: midSection,
  },
  {
    id: 3,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 2910, // BSTGL
        coordinates: [
          455, 288, 204, 493, 216, 525, 469, 680, 566, 592, 738, 690, 815, 612,
          1014, 720, 1163, 560, 1264, 609, 1385, 468, 1507, 521, 1681, 306,
          1685, 267, 1375, 145, 1345, 177, 1343, 211, 1318, 237, 1236, 203,
          1181, 136, 883, 19, 645, 220, 616, 299, 541, 359, 507, 339, 497, 308,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: [
          {
            tableId: 24492, // BSTGL
            coordinates: [
              454, 285, 202, 490, 213, 530, 472, 686, 568, 594, 557, 553, 466,
              489, 506, 345, 498, 309,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24495, // BSTGR
            coordinates: [
              1376, 144, 1686, 268, 1681, 305, 1506, 525, 1381, 469, 1387, 428,
              1434, 343, 1345, 217, 1346, 176,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
    ],
    background:
      "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/maps/backstage.webP",
  },
  {
    id: 4,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 2733, //VVIP
        coordinates: [
          340, 319, 290, 440, 302, 503, 1651, 521, 1662, 461, 1619, 336,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "VVIP",
        tableList: [
          {
            tableId: 23058, // VVIP-1
            coordinates: [340, 319, 290, 440, 302, 503, 682, 509, 702, 325],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23061, // VVIP-2
            coordinates: [796, 326, 776, 448, 781, 509, 1166, 515, 1161, 329],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23064, // VVIP-3
            coordinates: [
              1254, 333, 1263, 514, 1651, 521, 1662, 461, 1619, 336,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
    ],
    background: vvipSection,
  },
  {
    id: 5,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 2742, //RVIP 1
        coordinates: [
          327, 104, 278, 141, 279, 166, 649, 241, 691, 202, 691, 176,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RVIP 1",
        tableList: [
          {
            tableId: 23232, // RVIP-1
            coordinates: [
              327, 104, 278, 141, 279, 166, 384, 190, 435, 148, 434, 125,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23235, // RVIP-2
            coordinates: [
              465, 131, 415, 172, 416, 196, 531, 219, 531, 195, 576, 153,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23238, // RVIP-3
            coordinates: [
              575, 152, 531, 194, 531, 218, 649, 241, 691, 202, 691, 176,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 3028, // RVIP 2
        coordinates: [
          725, 183, 685, 224, 685, 249, 1094, 336, 1129, 285, 1130, 263,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RVIP 2",
        tableList: [
          {
            tableId: 23241, // RVIP-4
            coordinates: [
              725, 183, 685, 224, 685, 249, 806, 275, 806, 249, 842, 207,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23244, // RVIP-5
            coordinates: [
              842, 206, 806, 248, 806, 274, 931, 300, 968, 256, 968, 231,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23247, // RVIP-6
            coordinates: [
              1004, 237, 970, 281, 970, 309, 1094, 336, 1129, 285, 1130, 263,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2907, // RVIP 3
        coordinates: [1362, 308, 1336, 355, 1335, 382, 1794, 477, 1814, 396],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RVIP 3",
        tableList: [
          {
            tableId: 23250, // RVIP-7
            coordinates: [
              1362, 308, 1336, 355, 1335, 382, 1451, 406, 1482, 350, 1485, 334,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23253, // RVIP-8
            coordinates: [
              1524, 339, 1501, 388, 1498, 414, 1618, 442, 1651, 363,
            ],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23256, // RVIP-9
            coordinates: [1689, 371, 1665, 449, 1794, 477, 1814, 396],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      // RIGHT DAYBEDS
      {
        tableId: 3025, // RS LAGOON 1
        coordinates: [171, 308, 126, 343, 480, 427, 521, 386],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RS LAGOON 1",
        tableList: [
          {
            tableId: 23259, // RS-1
            coordinates: [171, 308, 126, 343, 200, 365, 245, 326],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23262, // RS-2
            coordinates: [260, 327, 213, 365, 291, 385, 335, 347],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23265, // RS-3
            coordinates: [350, 347, 307, 386, 386, 407, 428, 366],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23268, // RS-4
            coordinates: [444, 368, 402, 406, 480, 427, 521, 386],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2745, // RS LAGOON 2
        coordinates: [597, 404, 556, 447, 957, 538, 990, 492],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RS LAGOON 2",
        tableList: [
          {
            tableId: 23271, // RS-5
            coordinates: [597, 404, 556, 447, 639, 469, 679, 424],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23274, // RS-6
            coordinates: [696, 426, 657, 468, 740, 490, 780, 446],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23277, // RS-7
            coordinates: [796, 448, 760, 492, 849, 515, 884, 468],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23280, // RS-8
            coordinates: [900, 470, 864, 515, 957, 538, 990, 492],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2904, // RS LAGOON 3
        coordinates: [1269, 556, 1243, 605, 1714, 715, 1731, 659],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: [
          {
            tableId: 23283, // RS-9
            coordinates: [1269, 556, 1243, 605, 1342, 630, 1368, 580],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23286, // RS-10
            coordinates: [1385, 581, 1359, 631, 1460, 658, 1484, 605],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23289, // RS-11
            coordinates: [1504, 606, 1481, 660, 1587, 686, 1607, 631],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23292, // RS-12
            coordinates: [1627, 633, 1608, 689, 1714, 715, 1731, 659],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
        // area: "RS LAGOON 3",
      },
      {
        tableId: 2805, // RS POOL STAGE
        coordinates: [
          103, 539, 50, 586, 133, 612, 339, 666, 389, 613, 366, 591, 409, 544,
          230, 496, 179, 542,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RS POOL STAGE",
        tableList: [
          {
            tableId: 24228, // RS-13
            coordinates: [230, 496, 179, 542, 260, 566, 311, 521],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24225, // RS-14
            coordinates: [326, 521, 276, 567, 366, 591, 409, 544],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24231, // RS-26
            coordinates: [103, 539, 50, 586, 133, 612, 186, 562],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24243, // RS-27
            coordinates: [202, 565, 150, 612, 237, 639, 286, 587],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24246, // RS-28
            coordinates: [301, 589, 251, 639, 339, 666, 389, 613],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2754, // RS POOL
        coordinates: [
          426, 544, 379, 592, 404, 615, 357, 667, 1560, 980, 1582, 913, 1673,
          917, 1691, 851,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RS POOL",
        tableList: [
          {
            tableId: 24222, // RS-15
            coordinates: [426, 544, 379, 592, 468, 618, 511, 566],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24219, // RS-16
            coordinates: [527, 569, 484, 618, 571, 643, 615, 592],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24216, // RS-17
            coordinates: [632, 595, 590, 644, 683, 671, 723, 618],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24213, // RS-18
            coordinates: [739, 620, 699, 671, 794, 698, 834, 644],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23313, // RS-19
            coordinates: [849, 647, 811, 699, 909, 727, 946, 672],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23316, // RS-20
            coordinates: [963, 674, 927, 729, 1029, 757, 1062, 700],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23319, // RS-21
            coordinates: [1080, 702, 1047, 757, 1149, 787, 1180, 728],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23322, // RS-22
            coordinates: [1200, 732, 1168, 789, 1275, 819, 1304, 758],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23325, // RS-23
            coordinates: [1322, 762, 1294, 819, 1404, 850, 1429, 787],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23328, // RS-24
            coordinates: [1449, 791, 1423, 853, 1537, 884, 1559, 818],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23331, // RS-25
            coordinates: [1579, 823, 1558, 885, 1673, 917, 1691, 851],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24249, // RS-29
            coordinates: [404, 615, 357, 667, 445, 692, 494, 639],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24240, // RS-30
            coordinates: [510, 641, 464, 694, 554, 721, 601, 666],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24237, // RS-31
            coordinates: [619, 668, 574, 722, 671, 749, 713, 694],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24234, // RS-32
            coordinates: [731, 696, 688, 752, 786, 780, 826, 722],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23355, // RS-33
            coordinates: [844, 726, 804, 782, 907, 812, 943, 753],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23358, // RS-34
            coordinates: [963, 755, 925, 813, 1029, 843, 1064, 782],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23361, // RS-35
            coordinates: [1083, 785, 1049, 844, 1156, 876, 1188, 814],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23364, // RS-36
            coordinates: [1208, 816, 1177, 877, 1286, 909, 1315, 846],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23367, // RS-37
            coordinates: [1336, 849, 1308, 911, 1421, 944, 1447, 879],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23370, // RS-38
            coordinates: [1467, 883, 1443, 946, 1560, 980, 1582, 913],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
    ],
    background: rightSection,
  },

  {
    id: 6,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 2853, // SLDING POOL
        coordinates: [674, 186, 707, 247, 974, 198, 936, 140],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: [
          {
            tableId: 24393, // POOL-1
            coordinates: [841, 159, 873, 214, 974, 198, 936, 140],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24396, // POOL-2
            coordinates: [674, 186, 707, 247, 804, 226, 771, 169],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24399, // POOL-3
            coordinates: [449, 415, 471, 492, 579, 469, 550, 398],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24402, // POOL-4
            coordinates: [478, 504, 528, 586, 639, 555, 590, 479],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24405, // POOL-5
            coordinates: [545, 598, 614, 681, 727, 633, 657, 560],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24408, // POOL-6
            coordinates: [648, 709, 735, 784, 844, 722, 754, 649],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24411, // POOL-7
            coordinates: [770, 805, 877, 873, 976, 796, 872, 733],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24414, // POOL-8
            coordinates: [919, 898, 1040, 965, 1130, 870, 1012, 814],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24417, // POOL-9
            coordinates: [1106, 988, 1242, 1040, 1305, 933, 1176, 886],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
      {
        tableId: 2853, // SLDING POOL
        coordinates: [
          449, 415, 471, 492, 478, 504, 528, 586, 545, 598, 614, 681, 648, 709,
          735, 784, 770, 805, 877, 873, 919, 898, 1040, 965, 1106, 988, 1242,
          1040, 1305, 933, 1176, 886, 1130, 870, 1012, 814, 976, 796, 872, 733,
          844, 722, 754, 649, 727, 633, 657, 560, 639, 555, 590, 479, 579, 469,
          550, 398,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        tableList: [
          {
            tableId: 24393, // POOL-1
            coordinates: [841, 159, 873, 214, 974, 198, 936, 140],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24396, // POOL-2
            coordinates: [674, 186, 707, 247, 804, 226, 771, 169],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24399, // POOL-3
            coordinates: [449, 415, 471, 492, 579, 469, 550, 398],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24402, // POOL-4
            coordinates: [478, 504, 528, 586, 639, 555, 590, 479],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24405, // POOL-5
            coordinates: [545, 598, 614, 681, 727, 633, 657, 560],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24408, // POOL-6
            coordinates: [648, 709, 735, 784, 844, 722, 754, 649],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24411, // POOL-7
            coordinates: [770, 805, 877, 873, 976, 796, 872, 733],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24414, // POOL-8
            coordinates: [919, 898, 1040, 965, 1130, 870, 1012, 814],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 24417, // POOL-9
            coordinates: [1106, 988, 1242, 1040, 1305, 933, 1176, 886],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
    ],
    background: slidingSection,
  },
  {
    id: 7,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 2748, // ISLAND
        coordinates: [286, 568, 307, 739, 1720, 502, 1600, 366],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "ISLAND",
        tableList: [
          {
            tableId: 23373, // ISLAND-1
            coordinates: [286, 568, 307, 739, 552, 696, 512, 533],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23376, // ISLAND-2
            coordinates: [566, 524, 608, 687, 828, 649, 768, 494],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23379, // ISLAND-3
            coordinates: [948, 467, 1020, 618, 1226, 584, 1141, 438],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23382, // ISLAND-4
            coordinates: [1189, 430, 1277, 576, 1477, 543, 1372, 401],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
          {
            tableId: 23385, // ISLAND-5
            coordinates: [1418, 396, 1525, 533, 1720, 502, 1600, 366],
            shape: "polygon",
            status: TABLE_MAP_STATUS.Unknown,
            table: null,
          },
        ],
      },
    ],
    background: poolbarSection,
  },
]

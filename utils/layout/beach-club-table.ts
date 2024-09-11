import liveMap from "@/assets/img/map_layouts/live-map.webp"
import mainMap from "~/assets/img/map_layouts/atlas-new/main.webp"
import leftSection from "~/assets/img/map_layouts/atlas-new/left.webp"
import vvipSection from "~/assets/img/map_layouts/atlas-new/vvip.webp"
// import backstageSection from "~/assets/img/map_layouts/atlas-new/backstage.webp";
import midSection from "~/assets/img/map_layouts/atlas-new/mid.webp"
import rightSection from "~/assets/img/map_layouts/atlas-new/right.webp"
import slidingSection from "~/assets/img/map_layouts/atlas-new/sliding.webp"
import poolbarSection from "~/assets/img/map_layouts/atlas-new/poolbar.webp"
import copacabana from "~/assets/img/map_layouts/nye/copacabana.webp"
import pavilion from "~/assets/img/map_layouts/nye/pavilion.webp"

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
        area: "Palm Cove",
        textCoordinates: [55, 912],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 2, // middle
        coordinates: [
          408, 647, 505, 823, 964, 727, 949, 706, 905, 697, 921, 660, 811, 530,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Nirwana",
        textCoordinates: [488, 922],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 3, // backstage
        coordinates: [922, 687, 974, 589, 1100, 618, 1058, 717],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "The Main Stage",
        textCoordinates: [802, 927],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 4, // vvip
        coordinates: [822, 517, 882, 594, 1033, 544, 966, 474],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Sultan's",
        textCoordinates: [742, 787],
        style: "transform: rotate(-16deg)",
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
        area: "Surf Side",
        textCoordinates: [1280, 658],
        // style: "transform: rotate(-16deg)",
      },
      {
        tableId: 6, // sliding
        coordinates: [
          1365, 291, 1383, 387, 1413, 440, 1483, 466, 1580, 467, 1526, 289,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Kids Zone",
        textCoordinates: [1525, -59],
        style: "transform: rotate(17deg)",
      },
      {
        tableId: 7, // poolbar
        coordinates: [1581, 586, 1608, 677, 1905, 678, 1864, 586],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Hidden Island",
        textCoordinates: [1741, 671],
        // style: "transform: rotate(17deg)",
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
        coordinates: [1165, 191, 1183, 277, 1346, 270, 1348, 241, 1326, 184],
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
    background: leftSection,
  },
  {
    id: 2,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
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
        coordinates: [1446, 272, 1467, 344, 1612, 336, 1615, 309, 1588, 262],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // MID DAYBED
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
        tableId: 23430, // MS-11
        coordinates: [
          1673, 473, 1671, 491, 1695, 529, 1765, 524, 1769, 502, 1749, 469,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      }, // 12 skip, table tidak ada
      {
        tableId: 23103, // MS-13
        coordinates: [96, 664, 84, 705, 91, 728, 176, 721, 188, 675, 182, 657],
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
      {
        tableId: 23454, // MS-55
        coordinates: [1703, 715, 1733, 773, 1840, 767, 1806, 707],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: midSection,
  },
  {
    id: 3,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 24492, // BSTGL
        coordinates: [
          454, 285, 202, 490, 213, 530, 472, 686, 568, 594, 557, 553, 466, 489,
          506, 345, 498, 309,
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
    background:
      "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/maps/backstage.webP",
  },
  {
    id: 4,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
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
        coordinates: [1254, 333, 1263, 514, 1651, 521, 1662, 461, 1619, 336],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: vvipSection,
  },
  {
    id: 5,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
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
        coordinates: [1524, 339, 1501, 388, 1498, 414, 1618, 442, 1651, 363],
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
      // RIGHT DAYBEDS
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
    background: rightSection,
  },
  {
    id: 8,
    ratio: "0 0 1920 1100",
    maps: <Map[]>[
      // LS Table
      {
        tableId: 22971,
        coordinates: [380, 845, 389, 863, 402, 857, 393, 839],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22974,
        coordinates: [403, 834, 412, 852, 425, 846, 416, 828],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22977,
        coordinates: [426, 823, 435, 841, 448, 835, 439, 817],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22980,
        coordinates: [449, 811, 458, 829, 471, 823, 462, 805],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22983,
        coordinates: [472, 799, 481, 817, 494, 811, 485, 793],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22986,
        coordinates: [495, 788, 504, 806, 517, 800, 508, 782],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22989,
        coordinates: [518, 777, 527, 795, 540, 789, 531, 771],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22992,
        coordinates: [541, 765, 550, 783, 563, 777, 554, 759],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22995,
        coordinates: [564, 753, 573, 771, 586, 765, 577, 747],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22998,
        coordinates: [406, 896, 415, 914, 428, 908, 419, 890],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23001,
        coordinates: [428, 885, 437, 903, 450, 897, 441, 879],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23004,
        coordinates: [451, 873, 460, 891, 473, 885, 464, 867],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23007,
        coordinates: [475, 861, 484, 879, 497, 873, 488, 855],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23010,
        coordinates: [498, 848, 507, 866, 520, 860, 511, 842],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23013,
        coordinates: [520, 837, 529, 855, 542, 849, 533, 831],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23016,
        coordinates: [542, 826, 551, 844, 564, 838, 555, 820],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23019,
        coordinates: [564, 815, 573, 833, 586, 827, 577, 809],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23022,
        coordinates: [586, 804, 595, 822, 608, 816, 599, 798],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23025,
        coordinates: [373, 919, 381, 935, 404, 922, 396, 907],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23028,
        coordinates: [385, 943, 393, 959, 416, 946, 408, 931],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23031,
        coordinates: [398, 967, 406, 983, 429, 970, 421, 955],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // LVIP Table
      {
        tableId: 22956,
        coordinates: [357, 775, 368, 795, 394, 781, 384, 761],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22959,
        coordinates: [389, 758, 400, 778, 426, 764, 416, 744],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22962,
        coordinates: [427, 739, 438, 759, 464, 745, 454, 725],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22965,
        coordinates: [468, 718, 479, 738, 505, 724, 495, 704],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22968,
        coordinates: [503, 700, 514, 720, 540, 706, 530, 686],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // MS Table
      {
        tableId: 23067,
        coordinates: [617, 721, 626, 739, 639, 733, 630, 715],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23070,
        coordinates: [646, 706, 655, 724, 668, 718, 659, 700],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23073,
        coordinates: [678, 690, 687, 708, 700, 702, 691, 684],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23076,
        coordinates: [709, 674, 718, 692, 731, 686, 722, 668],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23079,
        coordinates: [739, 659, 748, 677, 761, 671, 752, 653],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23082,
        coordinates: [769, 643, 778, 661, 791, 655, 782, 637],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23637,
        coordinates: [798, 628, 807, 646, 820, 640, 811, 622],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23634,
        coordinates: [828, 613, 837, 631, 850, 625, 841, 607],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23628,
        coordinates: [858, 598, 867, 616, 880, 610, 871, 592],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23631,
        coordinates: [888, 583, 897, 601, 910, 595, 901, 577],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23430,
        coordinates: [918, 568, 927, 586, 940, 580, 931, 562],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23103,
        coordinates: [633, 752, 642, 770, 655, 764, 646, 746],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23106,
        coordinates: [654, 741, 663, 759, 676, 753, 667, 735],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23109,
        coordinates: [674, 731, 683, 749, 696, 743, 687, 725],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23112,
        coordinates: [694, 721, 703, 739, 716, 733, 707, 715],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23115,
        coordinates: [713, 711, 722, 729, 735, 723, 726, 705],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23118,
        coordinates: [733, 701, 742, 719, 755, 713, 746, 695],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23121,
        coordinates: [754, 690, 763, 708, 776, 702, 767, 684],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23124,
        coordinates: [774, 679, 783, 697, 796, 691, 787, 673],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23835,
        coordinates: [795, 670, 804, 688, 817, 682, 808, 664],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23832,
        coordinates: [816, 659, 825, 677, 838, 671, 829, 653],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23829,
        coordinates: [837, 649, 846, 667, 859, 661, 850, 643],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23826,
        coordinates: [858, 638, 867, 656, 880, 650, 871, 632],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23823,
        coordinates: [880, 627, 889, 645, 902, 639, 893, 621],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23433,
        coordinates: [901, 617, 910, 635, 923, 629, 914, 611],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23436,
        coordinates: [923, 606, 932, 624, 945, 618, 936, 600],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23439,
        coordinates: [944, 595, 953, 613, 966, 607, 957, 589],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23151,
        coordinates: [654, 782, 663, 800, 676, 794, 667, 776],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23154,
        coordinates: [680, 769, 689, 787, 702, 781, 693, 763],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23157,
        coordinates: [704, 756, 713, 774, 726, 768, 717, 750],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23160,
        coordinates: [727, 744, 736, 762, 749, 756, 740, 738],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23163,
        coordinates: [751, 732, 760, 750, 773, 744, 764, 726],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23166,
        coordinates: [775, 720, 784, 738, 797, 732, 788, 714],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23169,
        coordinates: [800, 707, 809, 725, 822, 719, 813, 701],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24018,
        coordinates: [824, 694, 833, 712, 846, 706, 837, 688],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24021,
        coordinates: [850, 681, 859, 699, 872, 693, 863, 675],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24024,
        coordinates: [876, 668, 885, 686, 898, 680, 889, 662],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24027,
        coordinates: [901, 656, 910, 674, 923, 668, 914, 650],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23442,
        coordinates: [925, 644, 934, 662, 947, 656, 938, 638],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23445,
        coordinates: [949, 632, 958, 650, 971, 644, 962, 626],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23448,
        coordinates: [972, 620, 981, 638, 994, 632, 985, 614],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23193,
        coordinates: [677, 808, 686, 826, 699, 820, 690, 802],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23196,
        coordinates: [701, 796, 710, 814, 723, 808, 714, 790],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23199,
        coordinates: [726, 783, 735, 801, 748, 795, 739, 777],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23202,
        coordinates: [750, 770, 759, 788, 772, 782, 763, 764],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23205,
        coordinates: [775, 756, 784, 774, 797, 768, 788, 750],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23208,
        coordinates: [801, 743, 810, 761, 823, 755, 814, 737],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23211,
        coordinates: [827, 731, 836, 749, 849, 743, 840, 725],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24030,
        coordinates: [853, 718, 862, 736, 875, 730, 866, 712],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24033,
        coordinates: [878, 704, 887, 722, 900, 716, 891, 698],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24036,
        coordinates: [904, 691, 913, 709, 926, 703, 917, 685],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24039,
        coordinates: [930, 678, 939, 696, 952, 690, 943, 672],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23451,
        coordinates: [956, 665, 965, 683, 978, 677, 969, 659],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23454,
        coordinates: [980, 653, 989, 671, 1002, 665, 993, 647],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // MVIP Table
      {
        tableId: 23034,
        coordinates: [595, 656, 606, 676, 632, 662, 622, 642],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23037,
        coordinates: [636, 635, 647, 655, 673, 641, 663, 621],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23040,
        coordinates: [674, 616, 685, 636, 711, 622, 701, 602],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23043,
        coordinates: [718, 593, 729, 613, 755, 599, 745, 579],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23046,
        coordinates: [754, 574, 765, 594, 791, 580, 781, 560],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23049,
        coordinates: [797, 552, 808, 572, 834, 558, 824, 538],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23052,
        coordinates: [833, 535, 844, 555, 870, 541, 860, 521],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23055,
        coordinates: [879, 513, 890, 533, 916, 519, 906, 499],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // VVIP Table
      {
        tableId: 23058,
        coordinates: [947, 479, 958, 499, 984, 485, 974, 465],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23061,
        coordinates: [990, 455, 1001, 475, 1027, 461, 1017, 441],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23064,
        coordinates: [1035, 432, 1046, 452, 1072, 438, 1062, 418],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // RS Table
      {
        tableId: 23259,
        coordinates: [1154, 498, 1154, 518, 1170, 519, 1170, 498],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23262,
        coordinates: [1181, 499, 1181, 519, 1197, 520, 1197, 499],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23265,
        coordinates: [1210, 499, 1210, 519, 1226, 520, 1226, 499],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23268,
        coordinates: [1237, 500, 1237, 520, 1253, 521, 1253, 500],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23271,
        coordinates: [1283, 501, 1283, 521, 1299, 522, 1299, 501],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23274,
        coordinates: [1309, 502, 1309, 522, 1325, 523, 1325, 502],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23277,
        coordinates: [1336, 503, 1336, 523, 1352, 524, 1352, 503],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23280,
        coordinates: [1363, 504, 1363, 524, 1379, 525, 1379, 504],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23283,
        coordinates: [1456, 506, 1456, 526, 1472, 527, 1472, 506],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23286,
        coordinates: [1483, 507, 1483, 527, 1499, 528, 1499, 507],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23289,
        coordinates: [1510, 508, 1510, 528, 1526, 529, 1526, 508],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23292,
        coordinates: [1537, 509, 1537, 529, 1553, 530, 1553, 509],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24228,
        coordinates: [1214, 561, 1214, 581, 1230, 582, 1230, 561],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24225,
        coordinates: [1241, 561, 1241, 581, 1257, 582, 1257, 561],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24222,
        coordinates: [1267, 562, 1267, 582, 1283, 583, 1283, 562],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24219,
        coordinates: [1293, 563, 1293, 583, 1309, 584, 1309, 563],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24216,
        coordinates: [1322, 564, 1322, 584, 1338, 585, 1338, 564],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24213,
        coordinates: [1350, 564, 1350, 584, 1366, 585, 1366, 564],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23313,
        coordinates: [1378, 565, 1378, 585, 1394, 586, 1394, 565],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23316,
        coordinates: [1406, 566, 1406, 586, 1422, 587, 1422, 566],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23319,
        coordinates: [1434, 566, 1434, 586, 1450, 587, 1450, 566],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23322,
        coordinates: [1462, 567, 1462, 587, 1478, 588, 1478, 567],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23325,
        coordinates: [1490, 567, 1490, 587, 1506, 588, 1506, 567],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23328,
        coordinates: [1517, 568, 1517, 588, 1533, 589, 1533, 568],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23331,
        coordinates: [1545, 569, 1545, 589, 1561, 590, 1561, 569],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24231,
        coordinates: [1192, 591, 1192, 611, 1208, 612, 1208, 591],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24243,
        coordinates: [1218, 591, 1218, 611, 1234, 612, 1234, 591],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24246,
        coordinates: [1244, 592, 1244, 612, 1260, 613, 1260, 592],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24249,
        coordinates: [1272, 593, 1272, 613, 1288, 614, 1288, 593],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24240,
        coordinates: [1301, 594, 1301, 614, 1317, 615, 1317, 594],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24237,
        coordinates: [1329, 594, 1329, 614, 1345, 615, 1345, 594],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24234,
        coordinates: [1357, 594, 1357, 614, 1373, 615, 1373, 594],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23355,
        coordinates: [1385, 595, 1385, 615, 1401, 616, 1401, 595],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23358,
        coordinates: [1414, 596, 1414, 616, 1430, 617, 1430, 596],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23361,
        coordinates: [1444, 596, 1444, 616, 1460, 617, 1460, 596],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23364,
        coordinates: [1472, 597, 1472, 617, 1488, 618, 1488, 597],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23367,
        coordinates: [1502, 598, 1502, 618, 1518, 619, 1518, 598],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23370,
        coordinates: [1530, 599, 1530, 619, 1546, 620, 1546, 599],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // RVIP Table
      {
        tableId: 23232,
        coordinates: [1153, 411, 1152, 433, 1181, 434, 1181, 411],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23235,
        coordinates: [1195, 412, 1194, 434, 1223, 435, 1223, 412],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23238,
        coordinates: [1234, 412, 1233, 434, 1262, 435, 1262, 412],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23241,
        coordinates: [1278, 413, 1277, 435, 1306, 436, 1306, 413],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23244,
        coordinates: [1315, 414, 1314, 436, 1343, 437, 1343, 414],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23247,
        coordinates: [1357, 415, 1356, 437, 1385, 438, 1385, 415],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23250,
        coordinates: [1449, 422, 1448, 444, 1477, 445, 1477, 422],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23253,
        coordinates: [1492, 423, 1491, 445, 1520, 446, 1520, 423],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23256,
        coordinates: [1533, 424, 1532, 446, 1561, 447, 1561, 424],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // Island Table
      {
        tableId: 23373,
        coordinates: [1641, 624, 13],
        shape: "circle",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23376,
        coordinates: [1691, 626, 13],
        shape: "circle",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23379,
        coordinates: [1758, 627, 13],
        shape: "circle",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23382,
        coordinates: [1801, 628, 13],
        shape: "circle",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23385,
        coordinates: [1845, 629, 13],
        shape: "circle",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // SOL Table
      // {
      //   tableId: 23403,
      //   coordinates: [1744, 497, 1744, 517, 1760, 518, 1760, 497],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23406,
      //   coordinates: [1772, 498, 1772, 518, 1788, 519, 1788, 498],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23409,
      //   coordinates: [1743, 534, 1743, 554, 1759, 555, 1759, 534],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23412,
      //   coordinates: [1772, 535, 1772, 555, 1788, 556, 1788, 535],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24354,
      //   coordinates: [1798, 499, 1798, 519, 1814, 520, 1814, 499],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24357,
      //   coordinates: [1812, 470, 1812, 490, 1828, 491, 1828, 470],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24360,
      //   coordinates: [1826, 499, 1826, 519, 1842, 520, 1842, 499],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24363,
      //   coordinates: [1826, 537, 1826, 557, 1842, 558, 1842, 537],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24420,
      //   coordinates: [1798, 536, 1798, 556, 1814, 557, 1814, 536],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // POOL Table
      {
        tableId: 24393,
        coordinates: [1584, 115, 1584, 135, 1605, 136, 1605, 115],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24396,
        coordinates: [1551, 114, 1551, 134, 1572, 135, 1572, 114],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24399,
        coordinates: [1491, 174, 1491, 194, 1512, 195, 1512, 174],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24402,
        coordinates: [1491, 203, 1491, 223, 1512, 224, 1512, 203],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24405,
        coordinates: [1494, 235, 1494, 255, 1515, 256, 1515, 235],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24408,
        coordinates: [1501, 271, 1508, 288, 1529, 280, 1523, 263],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24411,
        coordinates: [1514, 297, 1523, 316, 1543, 308, 1535, 289],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24414,
        coordinates: [1529, 329, 1542, 345, 1561, 331, 1549, 315],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24417,
        coordinates: [1549, 351, 1562, 366, 1579, 352, 1567, 338],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // backstage table
      {
        tableId: 24492,
        coordinates: [1038, 652, 1079, 665, 1065, 707, 1024, 694],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24495,
        coordinates: [1147, 597, 1188, 610, 1174, 652, 1133, 639],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: liveMap,
  },
  {
    id: 6,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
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
    background: slidingSection,
  },
  {
    id: 7,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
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
    background: poolbarSection,
  },
  {
    id: 12,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 39155, // COPA-1
        coordinates: [
          557, 431, 547, 408, 577, 324, 698, 324, 705, 344, 684, 431,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39156, // COPA-2
        coordinates: [730, 435, 723, 412, 741, 326, 866, 328, 859, 435],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39157, // COPA-3
        coordinates: [903, 440, 906, 331, 1031, 331, 1035, 441],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39158, // COPA-4
        coordinates: [
          1079, 446, 1069, 348, 1074, 335, 1197, 335, 1215, 422, 1210, 446,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39159, // COPA-5
        coordinates: [
          1255, 450, 1233, 355, 1242, 337, 1367, 338, 1398, 426, 1388, 450,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39160, // COPA-6
        coordinates: [
          576, 581, 590, 604, 732, 604, 752, 488, 745, 471, 609, 470,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39161, // COPA-7
        coordinates: [785, 608, 932, 607, 933, 476, 796, 476, 779, 587],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39162, // COPA-8
        coordinates: [984, 614, 1133, 613, 1139, 592, 1123, 480, 982, 481],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39163, // COPA-9
        coordinates: [
          1185, 619, 1167, 502, 1173, 485, 1311, 486, 1344, 599, 1333, 620,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39164, // COPA-10
        coordinates: [
          421, 828, 401, 810, 456, 659, 616, 660, 627, 679, 592, 827,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39165, // COPA-11
        coordinates: [
          653, 835, 639, 816, 671, 665, 831, 667, 836, 683, 823, 835,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39166, // COPA-12
        coordinates: [879, 842, 886, 672, 1051, 673, 1060, 842],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39167, // COPA-13
        coordinates: [
          1117, 853, 1100, 694, 1108, 678, 1268, 679, 1301, 833, 1296, 852,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39168, // COPA-14
        coordinates: [
          1353, 861, 1315, 700, 1329, 684, 1489, 685, 1547, 841, 1529, 861,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: copacabana,
  },
  {
    id: 13,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 39169, // S-1
        coordinates: [1353, 511, 1353, 477, 1439, 439, 1496, 489, 1391, 543],
        // coordinates: [
        //   1219, 104, 1345, 41, 1399, 86, 1399, 114, 1277, 175, 1278, 164, 1218,
        //   118,
        // ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39170, // S-2
        coordinates: [1497, 488, 1595, 434, 1539, 388, 1440, 438],
        // coordinates: [
        //   1452, 151, 1452, 124, 1522, 88, 1620, 169, 1554, 205, 1553, 232,
        // ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39171, // S-3
        coordinates: [
          1554, 233, 1555, 206, 1621, 169, 1720, 251, 1720, 279, 1651, 313,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39172, // S-4
        // coordinates: [1354, 483, 1547, 386, 1606, 435, 1411, 531],
        coordinates: [
          1452, 151, 1452, 124, 1522, 88, 1620, 169, 1554, 205, 1553, 232,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39173, // S-5
        // coordinates: [1385, 251, 1483, 201, 1403, 136, 1310, 187],
        coordinates: [
          1219, 104, 1345, 41, 1399, 86, 1399, 114, 1277, 175, 1278, 164, 1218,
          118,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39174, // S-6
        // coordinates: [1390, 252, 1447, 302, 1542, 252, 1486, 202],
        coordinates: [
          1152, 186, 1150, 152, 1217, 120, 1278, 170, 1274, 197, 1208, 231,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39175, // S-7
        // coordinates: [1527, 373, 1450, 304, 1546, 254, 1620, 318],
        coordinates: [
          1032, 246, 1029, 218, 1102, 182, 1106, 202, 1161, 249, 1085, 292,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 39176, // S-8
      //   coordinates: [1272, 316, 1383, 253, 1309, 188, 1193, 253],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      {
        tableId: 39177, // S-9
        // coordinates: [1336, 367, 1444, 304, 1385, 254, 1274, 317],
        coordinates: [1420, 436, 1526, 374, 1446, 305, 1337, 368],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39178, // S-10
        // coordinates: [1420, 436, 1526, 374, 1446, 305, 1337, 368],
        coordinates: [1527, 373, 1450, 304, 1546, 254, 1620, 318],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 39179, // S-11
      //   coordinates: [
      //     1152, 186, 1150, 152, 1217, 120, 1278, 170, 1274, 197, 1208, 231,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      {
        tableId: 39180, // S-12
        // coordinates: [
        //   1032, 246, 1029, 218, 1102, 182, 1106, 202, 1161, 249, 1085, 292,
        // ],
        coordinates: [1336, 367, 1444, 304, 1385, 254, 1274, 317],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39181, // S-13
        coordinates: [1390, 252, 1447, 302, 1542, 252, 1486, 202],
        // coordinates: [652, 445, 754, 538, 860, 469, 759, 383],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39183, // S-15
        // coordinates: [757, 541, 862, 472, 962, 561, 853, 629],
        coordinates: [1272, 316, 1383, 253, 1309, 188, 1193, 253],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39184, // S-16
        // coordinates: [855, 631, 964, 563, 1057, 645, 954, 713],
        coordinates: [1385, 251, 1483, 201, 1403, 136, 1310, 187],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39185, // DS-1
        // coordinates: [623, 550, 699, 496, 646, 448, 565, 502],
        coordinates: [855, 631, 964, 563, 1057, 645, 954, 713],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39186, // DS-2
        // coordinates: [751, 542, 701, 497, 624, 551, 675, 595],
        coordinates: [757, 541, 862, 472, 962, 561, 853, 629],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39187, // DS-3
        // coordinates: [779, 632, 820, 602, 753, 543, 711, 572],
        coordinates: [652, 445, 754, 538, 860, 469, 759, 383],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39188, // DT-1
        // coordinates: [803, 702, 875, 650, 822, 604, 746, 656],
        coordinates: [953, 715, 877, 764, 804, 703, 877, 651],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39189, // DT-2
        // coordinates: [953, 715, 877, 764, 804, 703, 877, 651],
        coordinates: [803, 702, 875, 650, 822, 604, 746, 656],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39190, // DT-3
        // coordinates: [364, 666, 437, 729, 513, 689, 437, 626],
        coordinates: [779, 632, 820, 602, 753, 543, 711, 572],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39191, // DT-4
        // coordinates: [471, 761, 550, 828, 628, 785, 547, 719],
        coordinates: [751, 542, 701, 497, 624, 551, 675, 595],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39192, // DT-5
        // coordinates: [581, 846, 663, 913, 734, 874, 653, 806],
        coordinates: [623, 550, 699, 496, 646, 448, 565, 502],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39193, // SB-1
        // coordinates: [261, 754, 343, 822, 419, 783, 334, 713],
        coordinates: [581, 846, 663, 913, 734, 874, 653, 806],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39194, // SB-2
        // coordinates: [370, 844, 454, 917, 532, 875, 447, 805],
        coordinates: [471, 761, 550, 828, 628, 785, 547, 719],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39195, // SB-3
        // coordinates: [475, 929, 561, 1002, 639, 961, 550, 889],
        coordinates: [364, 666, 437, 729, 513, 689, 437, 626],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39196, // SB-4
        coordinates: [475, 929, 561, 1002, 639, 961, 550, 889],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39197, // SB-5
        coordinates: [370, 844, 454, 917, 532, 875, 447, 805],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39198, // SB-6
        coordinates: [261, 754, 343, 822, 419, 783, 334, 713],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: pavilion,
  },
]

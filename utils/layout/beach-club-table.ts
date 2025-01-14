import liveMap from "@/assets/img/map_layouts/live-map.webp"
import mainMap from "~/assets/img/map_layouts/abc-2025/main.webp"
import leftSection from "~/assets/img/map_layouts/abc-2025/palm-cove.webp"
import vvipSection from "~/assets/img/map_layouts/abc-2025/sultan-sofa.webp"
import backstageSection from "~/assets/img/map_layouts/abc-2025/the-main-stage.webp"
import midSection from "~/assets/img/map_layouts/abc-general/nirwana.webp"
import rightSection from "~/assets/img/map_layouts/abc-general/surf-side.webp"
import slidingSection from "~/assets/img/map_layouts/abc-2025/kids-zone.webp"
import poolbarSection from "~/assets/img/map_layouts/abc-general/hidden-island.webp"
import copacabana from "~/assets/img/map_layouts/abc-2025/copacabana.webp"
import pavilion from "~/assets/img/map_layouts/abc-2025/pavilion.webp"
import palmCove from "~/assets/img/map_layouts/nye/palm-cove.webp"
import theKidsZone from "~/assets/img/map_layouts/abc-2025/the-kids-zone.webp"

import { Layout, Map, MapAction } from "../types/Map"
import { TABLE_MAP_STATUS } from "../types/Reservation"

export default <Layout[]>[
  {
    id: 0,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 1, // palm cove
        coordinates: [
          285, 775, 321, 659, 318, 652, 323, 636, 319, 627, 328, 598, 585, 564,
          585, 722, 557, 723,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Palm Cove",
        textCoordinates: [325, 785],
        style: "transform: rotate(-9deg)",
      },
      {
        tableId: 2, // nirwana
        coordinates: [
          618, 697, 612, 561, 936, 516, 964, 592, 982, 595, 988, 611, 975, 626,
          977, 638,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Nirwana",
        textCoordinates: [700, 670],
        style: "transform: rotate(-7deg)",
      },
      {
        tableId: 3, // the main stage
        coordinates: [
          1092, 671, 1071, 662, 1062, 673, 1041, 664, 1033, 673, 989, 656, 989,
          650, 997, 642, 979, 635, 979, 624, 1011, 589, 1028, 596, 1061, 567,
          1110, 580, 1118, 570, 1177, 591, 1177, 603, 1162, 622, 1162, 628,
          1143, 654, 1129, 649, 1118, 663, 1103, 657,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "The Main Stage",
        textCoordinates: [975, 775],
        style: "transform: rotate(-9deg)",
      },
      {
        tableId: 4, // sultan's
        coordinates: [
          952, 514, 960, 545, 971, 573, 1084, 556, 1103, 545, 1078, 496,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Sultan's",
        textCoordinates: [935, 700],
        style: "transform: rotate(-9deg)",
      },
      {
        tableId: 5, // surf side
        coordinates: [
          1131, 496, 1511, 548, 1522, 627, 1519, 632, 1531, 690, 1165, 632,
          1180, 602, 1180, 583, 1151, 579, 1114, 567,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Surf Side",
        textCoordinates: [1350, 435],
        style: "transform: rotate(6deg)",
      },
      {
        tableId: 6, // kids zone
        coordinates: [
          1412, 385, 1550, 402, 1594, 541, 1412, 517, 1413, 473, 1420, 445,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Kids Zone",
        textCoordinates: [1525, 315],
        style: "transform: rotate(6deg)",
      },
      {
        tableId: 7, // Hidden Island
        coordinates: [1600, 729, 1585, 671, 1853, 714, 1883, 774],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Hidden Island",
        textCoordinates: [1850, 460],
        style: "transform: rotate(9deg)",
      },
      {
        tableId: 12, // copacabana
        coordinates: [336, 512, 315, 574, 479, 552, 487, 494],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Copacabana",
        textCoordinates: [350, 575],
        style: "transform: rotate(-6deg)",
      },
      {
        tableId: 13, // pavilion
        coordinates: [
          197, 481, 82, 704, 74, 743, 246, 719, 323, 518, 317, 497, 296, 500,
          307, 472,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_MAP,
        area: "Pavilion",
        textCoordinates: [200, 610],
        style: "transform: rotate(0deg)",
      },
      {
        tableId: NIGHT_CLUB_OUTLET_ID, // super-club
        coordinates: [
          887, 184, 910, 179, 910, 137, 1065, 101, 1127, 122, 1127, 137, 1142,
          136, 1142, 155, 1156, 159, 1154, 203, 1022, 248,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CHANGE_OUTLET,
        area: "Super Club",
        textCoordinates: [1050, 210],
        style: "transform: rotate(0deg)",
      },
      {
        tableId: 14, // Atlas Pool Club
        coordinates:
          "M 1548 402 L 1535 362 C 1558 322 1561 264 1541 237 C 1519 205 1245 149 1144 217 C 1082 267 1224 336 1227 343 L 1233 358 C 1187 384 1228 398 1232 413 L 1235 424 L 1418 446 L 1412 385 Z",
        shape: "path",
        status: TABLE_MAP_STATUS.Available,
        action: MapAction.CUSTOM,
        area: "Atlas Pool Club",
        textCoordinates: [1350, 260],
        style: "transform: rotate(4deg)",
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
        coordinates: [
          576, 244, 567, 220, 582, 164, 704, 162, 698, 217, 701, 241,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22959, // LVIP-2
        coordinates: [703, 241, 700, 217, 706, 162, 829, 159, 831, 238],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22962, // LVIP-3
        coordinates: [867, 235, 864, 157, 985, 155, 991, 213, 991, 232],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22965, // LVIP-4
        coordinates: [
          1027, 231, 1024, 212, 1022, 153, 1143, 151, 1155, 204, 1151, 228,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22968, // LVIP-5
        coordinates: [
          1152, 228, 1156, 204, 1144, 151, 1265, 148, 1282, 202, 1276, 225,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22971, // LS-1
        coordinates: [
          538, 464, 530, 450, 542, 399, 613, 398, 617, 409, 610, 461,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22974, // LS-2
        coordinates: [640, 460, 634, 446, 644, 396, 721, 395, 715, 459],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22977, // LS-3
        coordinates: [742, 458, 737, 445, 742, 394, 817, 393, 816, 457],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22980, // LS-4
        coordinates: [841, 454, 839, 391, 914, 389, 917, 451],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22983, // LS-5
        coordinates: [942, 450, 941, 387, 1016, 386, 1019, 448],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22986, // LS-6
        coordinates: [1042, 447, 1040, 384, 1112, 383, 1119, 432, 1116, 445],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22989, // LS-7
        coordinates: [1143, 444, 1131, 382, 1208, 381, 1220, 426, 1215, 442],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22992, // LS-8
        coordinates: [1242, 441, 1226, 378, 1305, 375, 1320, 423, 1314, 439],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22995, // LS-9
        coordinates: [1342, 438, 1322, 373, 1402, 370, 1420, 420, 1412, 436],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22998, // LS-10
        coordinates: [496, 655, 487, 640, 503, 573, 588, 572, 580, 652],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23001, // LS-11
        coordinates: [611, 651, 604, 637, 612, 570, 697, 569, 697, 648],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23004, // LS-12
        coordinates: [726, 646, 720, 633, 725, 566, 810, 566, 811, 644],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23007, // LS-13
        coordinates: [837, 643, 835, 565, 922, 564, 924, 642],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23010, // LS-14
        coordinates: [951, 638, 948, 562, 1034, 561, 1038, 637],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23013, // LS-15
        coordinates: [1063, 634, 1062, 558, 1138, 554, 1150, 616, 1145, 631],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23016, // LS-16
        coordinates: [1176, 630, 1169, 553, 1248, 549, 1263, 612, 1256, 627],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23019, // LS-17
        coordinates: [1288, 626, 1274, 548, 1358, 546, 1376, 608, 1369, 624],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23022, // LS-18
        coordinates: [1399, 621, 1378, 546, 1465, 542, 1488, 603, 1479, 618],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },

      {
        tableId: 23025, // LS-19
        coordinates: [471, 784, 571, 783, 584, 696, 488, 698], // LS-19
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23028, // LS-20
        coordinates: [599, 781, 697, 779, 705, 690, 612, 691], // LS-20
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23031, // LS-21
        coordinates: [735, 773, 826, 771, 828, 685, 740, 688], // LS-21
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 35272, // LS-22
        coordinates: [860, 768, 948, 765, 945, 681, 861, 684], // LS-22
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 35275, // LS-23
        coordinates: [984, 764, 1070, 761, 1063, 676, 980, 679], // LS-23
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39134, // LS-24
        coordinates: [1101, 758, 1184, 755, 1172, 671, 1091, 674], // LS-24
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39135, // LS-25
        coordinates: [1303, 750, 1286, 668, 1204, 672, 1220, 751], // LS-25
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39136, // LS-26
        coordinates: [1428, 744, 1405, 662, 1322, 669, 1342, 749], // LS-26
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39137, // LS-27
        coordinates: [449, 901, 550, 897, 564, 806, 466, 809],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39138, // LS-28
        coordinates: [684, 893, 692, 803, 599, 806, 586, 896], // LS-28
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39139, // LS-29
        coordinates: [822, 888, 824, 799, 732, 801, 727, 891], // LS-29
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39140, // LS-30
        coordinates: [953, 882, 950, 792, 860, 795, 861, 884], // LS-30
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39141, // LS-31
        coordinates: [1083, 876, 1074, 786, 988, 789, 991, 879], // LS-31
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39142, // LS-32
        coordinates: [1205, 871, 1191, 782, 1104, 784, 1114, 874], // LS-32
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39143, // LS-33
        coordinates: [1333, 865, 1312, 776, 1227, 780, 1243, 868], // LS-33
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39144, // LS-34
        coordinates: [1464, 861, 1438, 770, 1352, 773, 1374, 863], // LS-34
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },

      {
        tableId: 39145, // LS-35
        coordinates: [377, 458, 391, 391, 461, 388, 469, 400, 455, 456],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39146, // LS-36
        coordinates: [349, 544, 368, 471, 440, 469, 448, 481, 430, 542],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39147, // LS-37
        coordinates: [307, 662, 332, 580, 408, 577, 418, 589, 400, 660],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39148, // LS-38
        coordinates: [273, 774, 294, 684, 378, 681, 389, 692, 370, 772],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39149, // LS-39
        coordinates: [234, 899, 258, 801, 347, 798, 357, 808, 334, 898],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: leftSection,
  },
  // {
  //   id: 1,
  //   ratio: "0 0 1920 1080",
  //   maps: <Map[]>[
  //     {
  //       tableId: 22956, // LVIP-1
  //       coordinates: [
  //         726, 189, 721, 167, 730, 105, 857, 104, 854, 167, 856, 189, 726, 189,
  //       ],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22959, // LVIP-2
  //       coordinates: [
  //         856, 188, 855, 166, 858, 104, 984, 103, 985, 166, 985, 188, 856, 188,
  //       ],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22962, // LVIP-3
  //       coordinates: [
  //         1024, 187, 1026, 165, 1023, 103, 1146, 102, 1156, 164, 1151, 187,
  //         1024, 188,
  //       ],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22965, // LVIP-4
  //       coordinates: [
  //         1188, 186, 1194, 163, 1185, 102, 1313, 101, 1327, 162, 1319, 185,
  //         1188, 186,
  //       ],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22968, // LVIP-5
  //       coordinates: [
  //         1320, 186, 1329, 163, 1313, 101, 1439, 100, 1459, 161, 1446, 185,
  //         1320, 186,
  //       ],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22971, // LS-1
  //       coordinates: [697, 425, 703, 363, 774, 362, 771, 425, 697, 425],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22974, // LS-2
  //       coordinates: [801, 426, 805, 362, 876, 363, 875, 425, 801, 426],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22977, // LS-3
  //       coordinates: [904, 424, 906, 362, 978, 362, 977, 424],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22980, // LS-4
  //       coordinates: [1007, 424, 1008, 361, 1079, 361, 1081, 424],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22983, // LS-5
  //       coordinates: [1109, 423, 1110, 360, 1181, 359, 1184, 423],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22986, // LS-6
  //       coordinates: [1212, 422, 1206, 359, 1276, 358, 1286, 423],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22989, // LS-7
  //       coordinates: [1314, 421, 1303, 359, 1379, 357, 1391, 422],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22992, // LS-8
  //       coordinates: [1416, 421, 1403, 359, 1480, 357, 1494, 421],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22995, // LS-9
  //       coordinates: [1519, 420, 1501, 359, 1579, 354, 1601, 420],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 22998, // LS-10
  //       coordinates: [670, 634, 671, 556, 752, 555, 751, 633],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23001, // LS-11
  //       coordinates: [785, 633, 787, 555, 867, 555, 867, 632],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23004, // LS-12
  //       coordinates: [900, 632, 904, 554, 983, 554, 982, 632],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23007, // LS-13
  //       coordinates: [1015, 630, 1016, 553, 1095, 553, 1098, 631],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23010, // LS-14
  //       coordinates: [1135, 629, 1131, 552, 1206, 551, 1216, 629],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23013, // LS-15
  //       coordinates: [1245, 628, 1239, 552, 1319, 551, 1330, 629],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23016, // LS-16
  //       coordinates: [1358, 627, 1347, 551, 1431, 550, 1448, 627],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23019, // LS-17
  //       coordinates: [1474, 626, 1457, 549, 1542, 549, 1564, 626],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23022, // LS-18
  //       coordinates: [1587, 625, 1564, 551, 1654, 548, 1680, 625],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23025, // LS-19
  //       coordinates: [
  //         654, 776, 663, 692, 749, 690, 754, 695, 748, 780, 660, 782,
  //       ], // LS-19
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23028, // LS-20
  //       coordinates: [
  //         776, 775, 780, 690, 866, 688, 870, 693, 869, 778, 781, 781,
  //       ], // LS-20
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 23031, // LS-21
  //       coordinates: [899, 777, 898, 689, 985, 686, 988, 777, 899, 780], // LS-21
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 35272, // LS-22
  //       coordinates: [1021, 778, 1016, 687, 1104, 684, 1114, 768, 1110, 776], // LS-22
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 35275, // LS-23
  //       coordinates: [
  //         1143, 776, 1133, 691, 1137, 685, 1223, 682, 1238, 767, 1233, 774,
  //       ], // LS-23
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39134, // LS-24
  //       coordinates: [
  //         1266, 775, 1250, 690, 1257, 683, 1343, 680, 1364, 765, 1356, 773,
  //       ], // LS-24
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39135, // LS-25
  //       coordinates: [
  //         1390, 773, 1369, 688, 1379, 680, 1464, 678, 1489, 763, 1480, 771,
  //       ], // LS-25
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39136, // LS-26
  //       coordinates: [
  //         1515, 773, 1489, 686, 1501, 679, 1587, 677, 1617, 762, 1606, 770,
  //       ], // LS-26
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39137, // LS-27
  //       coordinates: [628, 947, 639, 844, 731, 841, 738, 846, 731, 945], // LS-27
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39138, // LS-28
  //       coordinates: [760, 946, 765, 843, 860, 840, 860, 944], // LS-28
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39139, // LS-29
  //       coordinates: [891, 944, 891, 842, 986, 838, 990, 941], // LS-29
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39140, // LS-30
  //       coordinates: [1023, 943, 1018, 840, 1114, 837, 1124, 940], // LS-30
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39141, // LS-31
  //       coordinates: [1156, 942, 1144, 842, 1150, 838, 1242, 835, 1258, 940], // LS-31
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39142, // LS-32
  //       coordinates: [1289, 941, 1271, 842, 1278, 837, 1371, 833, 1393, 938], // LS-32
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39143, // LS-33
  //       coordinates: [1422, 940, 1399, 841, 1409, 836, 1502, 833, 1531, 936], // LS-33
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39144, // LS-34
  //       coordinates: [1558, 938, 1528, 839, 1541, 835, 1634, 831, 1667, 934], // LS-34
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },

  //     {
  //       tableId: 39145, // LS-35
  //       coordinates: [549, 349, 618, 348, 625, 359, 615, 416, 539, 417],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39146, // LS-36
  //       coordinates: [529, 438, 601, 436, 609, 446, 596, 511, 515, 511],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39147, // LS-37
  //       coordinates: [501, 553, 579, 552, 587, 562, 573, 634, 488, 633],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39148, // LS-38
  //       coordinates: [474, 664, 557, 664, 567, 672, 551, 754, 457, 753],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39149, // LS-39
  //       coordinates: [449, 789, 535, 790, 542, 795, 524, 889, 426, 887],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //   ],
  //   background: palmCove,
  // },
  {
    id: 2,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23034, // MVIP-1
        coordinates: [
          319, 365, 308, 343, 332, 296, 464, 291, 459, 340, 452, 360,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23037, // MVIP-2
        coordinates: [
          487, 356, 480, 335, 496, 289, 624, 283, 616, 329, 619, 351,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23040, // MVIP-3
        coordinates: [
          621, 351, 618, 329, 626, 283, 757, 278, 757, 326, 756, 346,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23043, // MVIP-4
        coordinates: [
          790, 342, 788, 322, 792, 276, 916, 271, 920, 316, 920, 338,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23046, // MVIP-5
        coordinates: [
          922, 338, 922, 315, 918, 271, 1042, 266, 1053, 308, 1052, 332,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23049, // MVIP-6
        coordinates: [
          1085, 328, 1080, 313, 1074, 264, 1198, 258, 1215, 301, 1211, 323,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23052, // MVIP-7
        coordinates: [
          1213, 323, 1217, 301, 1199, 258, 1321, 253, 1344, 294, 1337, 318,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23055, // MVIP-8
        coordinates: [
          1371, 315, 1362, 300, 1350, 261, 1352, 252, 1470, 247, 1499, 287,
          1491, 310,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // MID DAYBED
      {
        tableId: 23067, // MS-1
        coordinates: [
          250, 560, 246, 546, 269, 499, 338, 497, 342, 508, 326, 558,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23070, // MS-2
        coordinates: [
          368, 555, 361, 537, 380, 493, 452, 491, 455, 502, 440, 553,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23073, // MS-3
        coordinates: [
          496, 547, 489, 534, 506, 484, 570, 483, 576, 495, 566, 544,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23076, // MS-4
        coordinates: [
          608, 541, 603, 527, 613, 482, 681, 481, 684, 488, 679, 539,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23079, // MS-5
        coordinates: [732, 533, 729, 521, 735, 475, 804, 474, 802, 531],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23082, // MS-6
        coordinates: [841, 527, 840, 467, 909, 466, 913, 525],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23637, // MS-7
        coordinates: [963, 520, 957, 463, 1027, 460, 1033, 503, 1031, 517],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23634, // MS-8
        coordinates: [1070, 515, 1060, 458, 1130, 455, 1141, 496, 1137, 512],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23628, // MS-9
        coordinates: [1190, 508, 1175, 451, 1245, 448, 1261, 490, 1256, 506],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23631, // MS-10
        coordinates: [1294, 502, 1274, 448, 1347, 443, 1367, 483, 1360, 500],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23430, // MS-11
        coordinates: [
          1410, 495, 1386, 446, 1387, 440, 1459, 437, 1483, 477, 1475, 493,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      }, // 12 skip, table tidak ada
      {
        tableId: 23103, // MS-13
        coordinates: [
          175, 650, 165, 635, 193, 582, 269, 579, 276, 592, 252, 646,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23106, // MS-14
        coordinates: [
          277, 644, 267, 628, 293, 575, 368, 572, 371, 586, 352, 640,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23109, // MS-15
        coordinates: [
          376, 638, 368, 622, 388, 568, 463, 567, 467, 579, 452, 635,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23112, // MS-16
        coordinates: [
          476, 632, 468, 616, 482, 567, 558, 565, 562, 576, 552, 628,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23115, // MS-17
        coordinates: [573, 626, 567, 611, 578, 562, 654, 560, 648, 623],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23118, // MS-18
        coordinates: [670, 620, 665, 606, 672, 558, 747, 556, 747, 617],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23121, // MS-19
        coordinates: [764, 614, 765, 554, 839, 551, 840, 611],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23124, // MS-20
        coordinates: [860, 609, 859, 549, 931, 546, 935, 606],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23835, // MS-21
        coordinates: [955, 604, 950, 545, 1023, 541, 1031, 600],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23832, // MS-22
        coordinates: [1048, 597, 1040, 539, 1114, 535, 1124, 576, 1122, 594],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23829, // MS-23
        coordinates: [1141, 592, 1128, 533, 1201, 528, 1217, 572, 1213, 588],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23826, // MS-24
        coordinates: [1233, 586, 1213, 527, 1290, 521, 1309, 566, 1304, 583],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23823, // MS-25
        coordinates: [1325, 581, 1300, 519, 1379, 515, 1400, 560, 1394, 579],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23433, // MS-26
        coordinates: [
          1414, 575, 1388, 522, 1393, 513, 1466, 510, 1491, 555, 1485, 572,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23436, // MS-27
        coordinates: [
          1505, 569, 1474, 516, 1478, 507, 1550, 505, 1580, 550, 1574, 566,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23439, // MS-28
        coordinates: [
          1592, 563, 1562, 517, 1570, 504, 1640, 504, 1669, 545, 1663, 561,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23151, // MS-29
        coordinates: [135, 775, 172, 695, 265, 693, 230, 773],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23154, // MS-30
        coordinates: [263, 766, 293, 690, 383, 687, 357, 762],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23157, // MS-31
        coordinates: [390, 758, 414, 683, 500, 680, 482, 753],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23160, // MS-32
        coordinates: [517, 750, 532, 675, 618, 672, 607, 744],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23163, // MS-33
        coordinates: [641, 742, 651, 667, 735, 664, 730, 736],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23166, // MS-34
        coordinates: [764, 734, 766, 661, 851, 659, 851, 730],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23169, // MS-35
        coordinates: [884, 729, 882, 655, 966, 652, 972, 724],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24018, // MS-36
        coordinates: [1004, 721, 995, 650, 1078, 645, 1090, 716],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24021, // MS-37
        coordinates: [1122, 713, 1107, 641, 1190, 635, 1209, 706],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24024, // MS-38
        coordinates: [1240, 708, 1218, 635, 1300, 628, 1324, 701],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24027, // MS-39
        coordinates: [1356, 700, 1327, 628, 1409, 622, 1440, 693],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23442, // MS-40
        coordinates: [1469, 691, 1434, 620, 1519, 614, 1552, 682],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23445, // MS-41
        coordinates: [1580, 684, 1542, 614, 1625, 609, 1664, 675],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23448, // MS-42
        coordinates: [1691, 674, 1650, 608, 1729, 602, 1776, 667],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23193, // MS-43
        coordinates: [147, 886, 183, 798, 289, 791, 255, 880],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23196, // MS-44
        coordinates: [286, 876, 316, 786, 414, 782, 389, 869],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23199, // MS-45
        coordinates: [422, 866, 448, 778, 540, 774, 524, 859],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23202, // MS-46
        coordinates: [558, 856, 572, 770, 665, 766, 655, 849],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23205, // MS-47
        coordinates: [692, 846, 698, 761, 790, 757, 788, 840],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23208, // MS-48
        coordinates: [824, 837, 824, 755, 914, 752, 919, 831],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23211, // MS-49
        coordinates: [953, 828, 946, 749, 1037, 743, 1048, 822],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24030, // MS-50
        coordinates: [1081, 820, 1067, 738, 1155, 732, 1176, 813],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24033, // MS-51
        coordinates: [1208, 810, 1187, 731, 1274, 725, 1299, 803],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24036, // MS-52
        coordinates: [1333, 801, 1305, 722, 1391, 716, 1424, 793],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24039, // MS-53
        coordinates: [1455, 792, 1421, 716, 1505, 709, 1547, 785],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23451, // MS-54
        coordinates: [1576, 784, 1535, 707, 1624, 701, 1667, 776],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23454, // MS-55
        coordinates: [1696, 775, 1649, 700, 1739, 694, 1787, 768],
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
          286, 618, 276, 560, 603, 489, 645, 508, 646, 521, 579, 541, 816, 657,
          813, 717, 683, 773, 566, 696, 434, 745,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24495, // BSTGR
        coordinates: [
          1621, 618, 1631, 556, 1300, 482, 1255, 502, 1255, 517, 1343, 540,
          1107, 656, 1107, 715, 1237, 771, 1352, 692, 1484, 741,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: backstageSection,
  },
  {
    id: 4,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23058, // VVIP-1
        coordinates: [
          267, 614, 244, 549, 353, 450, 690, 452, 664, 571, 645, 614,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23061, // VVIP-2
        coordinates: [
          740, 614, 735, 549, 771, 450, 1103, 451, 1128, 553, 1121, 615,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23064, // VVIP-3
        coordinates: [
          1218, 616, 1203, 571, 1185, 454, 1523, 452, 1620, 553, 1598, 616,
        ],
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
          355, 216, 346, 200, 382, 163, 463, 185, 463, 194, 427, 236,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23235, // RVIP-2
        coordinates: [
          450, 240, 443, 224, 475, 186, 550, 204, 523, 243, 526, 259,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23238, // RVIP-3
        coordinates: [
          527, 259, 524, 243, 551, 204, 636, 224, 638, 237, 608, 280,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23241, // RVIP-4
        coordinates: [
          632, 285, 627, 268, 656, 228, 736, 247, 711, 290, 713, 306,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23244, // RVIP-5
        coordinates: [
          715, 306, 713, 290, 738, 247, 827, 269, 827, 280, 800, 327,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23247, // RVIP-6
        coordinates: [
          825, 332, 824, 316, 849, 274, 934, 294, 935, 307, 911, 354,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23250, // RVIP-7
        coordinates: [
          1075, 393, 1076, 377, 1096, 332, 1172, 350, 1168, 369, 1153, 412,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23253, // RVIP-8
        coordinates: [1185, 419, 1205, 358, 1284, 377, 1268, 441],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23256, // RVIP-9
        coordinates: [1299, 448, 1313, 385, 1400, 404, 1392, 455, 1385, 469],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // RIGHT DAYBEDS
      {
        tableId: 23259, // RS-1
        coordinates: [250, 382, 285, 344, 332, 358, 300, 398],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23262, // RS-2
        coordinates: [312, 399, 345, 360, 393, 375, 361, 415],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23265, // RS-3
        coordinates: [375, 417, 407, 377, 456, 392, 425, 433],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23268, // RS-4
        coordinates: [439, 435, 470, 394, 519, 408, 490, 451],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23271, // RS-5
        coordinates: [548, 466, 577, 423, 627, 438, 600, 482],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23274, // RS-6
        coordinates: [617, 485, 643, 442, 694, 457, 669, 501],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23277, // RS-7
        coordinates: [687, 505, 712, 460, 765, 476, 740, 522],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23280, // RS-8
        coordinates: [757, 525, 782, 479, 836, 495, 813, 542],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23283, // RS-9
        coordinates: [1025, 600, 1042, 550, 1101, 566, 1085, 618],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23286, // RS-10
        coordinates: [1101, 622, 1117, 570, 1176, 587, 1162, 640],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23289, // RS-11
        coordinates: [1179, 645, 1193, 591, 1254, 608, 1242, 662],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23292, // RS-12
        coordinates: [1259, 667, 1271, 612, 1334, 630, 1323, 685],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24228, // RS-13
        coordinates: [302, 569, 337, 524, 390, 540, 355, 587],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24225, // RS-14
        coordinates: [372, 591, 404, 545, 457, 560, 424, 609],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24222, // RS-15
        coordinates: [442, 613, 476, 566, 528, 582, 496, 631],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24219, // RS-16
        coordinates: [515, 636, 548, 588, 599, 604, 570, 654],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24216, // RS-17
        coordinates: [589, 660, 618, 610, 674, 626, 645, 678],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24213, // RS-18
        coordinates: [665, 683, 694, 632, 750, 649, 724, 703],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23313, // RS-19
        coordinates: [744, 708, 771, 655, 828, 672, 803, 727],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23316, // RS-20
        coordinates: [824, 733, 848, 678, 907, 697, 885, 752],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23319, // RS-21
        coordinates: [907, 759, 931, 703, 989, 721, 969, 779],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23322, // RS-22
        coordinates: [992, 786, 1012, 728, 1074, 747, 1056, 806],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23325, // RS-23
        coordinates: [1080, 813, 1097, 753, 1160, 774, 1144, 834],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23328, // RS-24
        coordinates: [1170, 841, 1184, 780, 1248, 800, 1236, 863],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23331, // RS-25
        coordinates: [1262, 870, 1274, 808, 1340, 825, 1331, 892],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24231, // RS-26
        coordinates: [216, 624, 258, 578, 309, 593, 269, 643],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24243, // RS-27
        coordinates: [287, 647, 325, 599, 377, 615, 340, 665],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24246, // RS-28
        coordinates: [358, 671, 393, 622, 448, 638, 413, 690],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24249, // RS-29
        coordinates: [432, 695, 467, 645, 521, 661, 488, 714],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24240, // RS-30
        coordinates: [508, 720, 542, 668, 596, 685, 565, 740],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24237, // RS-31
        coordinates: [585, 746, 619, 693, 674, 709, 644, 766],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24234, // RS-32
        coordinates: [665, 773, 696, 718, 753, 734, 726, 793],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23355, // RS-33
        coordinates: [747, 799, 777, 741, 835, 760, 809, 820],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23358, // RS-34
        coordinates: [832, 827, 858, 768, 918, 787, 895, 848],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23361, // RS-35
        coordinates: [919, 856, 944, 795, 1005, 814, 984, 877],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23364, // RS-36
        coordinates: [1009, 885, 1029, 822, 1094, 842, 1076, 907],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23367, // RS-37
        coordinates: [1101, 916, 1119, 850, 1185, 871, 1170, 938],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23370, // RS-38
        coordinates: [1197, 947, 1211, 880, 1277, 900, 1267, 970],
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
        coordinates: [614, 138, 626, 178, 693, 169, 678, 128],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24396, // POOL-2
        coordinates: [
          528, 204, 592, 185, 591, 177, 557, 150, 502, 167, 502, 175, 499, 175,
          499, 181,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24399, // POOL-3
        coordinates: [
          315, 318, 399, 311, 411, 269, 407, 261, 401, 263, 399, 256, 325, 261,
          322, 269, 314, 308,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24402, // POOL-4
        coordinates: [
          424, 399, 411, 348, 404, 339, 317, 358, 323, 403, 328, 422,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24405, // POOL-5
        coordinates: [402, 530, 497, 489, 493, 479, 448, 430, 353, 466],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24408, // POOL-6
        coordinates: [
          509, 639, 593, 575, 590, 566, 514, 522, 434, 582, 436, 595,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24411, // POOL-7
        coordinates: [
          686, 734, 758, 654, 755, 644, 663, 604, 596, 675, 600, 692,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24414, // POOL-8
        coordinates: [
          909, 821, 960, 727, 959, 716, 853, 682, 804, 773, 810, 785,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24417, // POOL-9
        coordinates: [1157, 854, 1165, 742, 1042, 725, 1025, 839],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24462, // POOL-10
        coordinates: [1277, 810, 1388, 912, 1498, 824, 1378, 726, 1286, 786],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39150, // POOL-11
        coordinates: [1413, 714, 1524, 802, 1623, 722, 1502, 637, 1423, 693],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39151, // POOL-12
        coordinates: [1531, 630, 1644, 706, 1729, 635, 1612, 562, 1542, 610],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39152, // POOL-13
        coordinates: [459, 997, 567, 875, 451, 807, 339, 920],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39153, // POOL-14
        coordinates: [739, 1079, 798, 975, 663, 916, 552, 1077],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: slidingSection,
  },
  // {
  //   id: 6,
  //   ratio: "0 0 1920 1080",
  //   maps: <Map[]>[
  //     {
  //       tableId: 24393, // POOL-1
  //       coordinates: [877, 237, 862, 211, 904, 201, 921, 227],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24396, // POOL-2
  //       coordinates: [779, 240, 798, 268, 843, 254, 823, 226],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24399, // POOL-3
  //       coordinates: [660, 389, 645, 349, 698, 335, 714, 375],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24402, // POOL-4
  //       coordinates: [699, 459, 675, 418, 731, 397, 756, 439],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24405, // POOL-5
  //       coordinates: [757, 530, 720, 488, 776, 457, 814, 498],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24408, // POOL-6
  //       coordinates: [857, 605, 802, 569, 850, 523, 907, 557],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24411, // POOL-7
  //       coordinates: [914, 638, 950, 581, 1014, 608, 979, 668],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24414, // POOL-8
  //       coordinates: [1036, 693, 1063, 628, 1130, 650, 1108, 716],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24417, // POOL-9
  //       coordinates: [1175, 743, 1182, 672, 1260, 686, 1257, 759],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 24462, // POOL-10
  //       coordinates: [1295, 730, 1355, 795, 1420, 752, 1361, 688],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39150, // POOL-11
  //       coordinates: [1383, 677, 1444, 737, 1506, 695, 1444, 636],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39151, // POOL-12
  //       coordinates: [1525, 682, 1463, 626, 1521, 589, 1586, 642],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     // {
  //     //   tableId: 39152, // POOL-13
  //     //   coordinates: [768, 781, 836, 822, 884, 756, 817, 716],
  //     //   shape: "polygon",
  //     //   status: TABLE_MAP_STATUS.Unknown,
  //     //   table: null,
  //     // },
  //     {
  //       tableId: 39152, // POOL-13
  //       // tableId: 39153, // POOL-14
  //       coordinates: [872, 839, 948, 876, 985, 799, 912, 765],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //     {
  //       tableId: 39153, // POOL-14
  //       // tableId: 39154, // POOL-15
  //       coordinates: [990, 895, 1075, 924, 1097, 838, 1018, 811],
  //       shape: "polygon",
  //       status: TABLE_MAP_STATUS.Unknown,
  //       table: null,
  //     },
  //   ],
  //   background: theKidsZone,
  // },
  {
    id: 7,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23373, // ISLAND-1
        coordinates: [339, 844, 331, 829, 365, 641, 587, 602, 589, 797],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23376, // ISLAND-2
        coordinates: [
          653, 783, 646, 768, 636, 596, 846, 560, 888, 723, 889, 735,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23379, // ISLAND-3
        coordinates: [
          1076, 699, 1076, 694, 1007, 532, 1164, 507, 1248, 653, 1248, 666,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23382, // ISLAND-4
        coordinates: [
          1312, 652, 1313, 648, 1215, 497, 1356, 472, 1465, 609, 1464, 622,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23385, // ISLAND-5
        coordinates: [
          1531, 607, 1532, 604, 1408, 463, 1540, 441, 1670, 569, 1666, 579,
        ],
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
        coordinates: [423, 366, 535, 366, 578, 269, 467, 271],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39156, // COPA-2
        coordinates: [660, 366, 681, 268, 789, 268, 774, 365],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39157, // COPA-3
        coordinates: [893, 364, 1007, 363, 1007, 264, 889, 265],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39158, // COPA-4
        coordinates: [1130, 362, 1244, 361, 1213, 261, 1110, 262],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39159, // COPA-5
        coordinates: [1474, 357, 1424, 263, 1315, 265, 1361, 363],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39160, // COPA-6
        coordinates: [454, 562, 595, 565, 629, 449, 496, 450],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39161, // COPA-7
        coordinates: [743, 562, 873, 558, 878, 430, 751, 434],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39162, // COPA-8
        coordinates: [1024, 558, 1153, 554, 1132, 428, 1012, 430],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39163, // COPA-9
        coordinates: [1300, 556, 1427, 553, 1433, 535, 1388, 433, 1265, 436],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39164, // COPA-10
        coordinates: [326, 829, 562, 826, 610, 645, 402, 641],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39165, // COPA-11
        coordinates: [633, 825, 850, 822, 861, 636, 670, 635],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39166, // COPA-12
        coordinates: [922, 821, 1125, 818, 1103, 631, 923, 632],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39167, // COPA-13
        coordinates: [1209, 819, 1417, 816, 1355, 625, 1178, 630],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39168, // COPA-14
        coordinates: [1505, 815, 1724, 810, 1626, 620, 1434, 626],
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
        coordinates: [1460, 521, 1529, 564, 1603, 508, 1523, 460, 1470, 496],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39170, // S-2
        coordinates: [1604, 507, 1678, 453, 1598, 411, 1524, 459],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39171, // S-3
        coordinates: [
          1625, 358, 1662, 334, 1673, 312, 1559, 259, 1524, 281, 1515, 304,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39172, // S-4
        coordinates: [
          1513, 303, 1522, 280, 1557, 258, 1460, 214, 1422, 233, 1416, 255,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39173, // S-5
        coordinates: [
          1295, 269, 1368, 234, 1373, 213, 1326, 189, 1253, 222, 1251, 233,
          1290, 254, 1289, 264,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39174, // S-6
        coordinates: [
          1194, 272, 1238, 297, 1282, 277, 1288, 256, 1240, 230, 1195, 249,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39175, // S-7
        coordinates: [
          1115, 307, 1160, 335, 1213, 307, 1166, 279, 1165, 263, 1115, 284,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39176, // S-8
        coordinates: [1349, 446, 1425, 499, 1492, 448, 1415, 401],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39177, // S-9
        coordinates: [1417, 400, 1494, 447, 1547, 407, 1471, 365],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39178, // S-10
        coordinates: [1473, 364, 1549, 406, 1596, 367, 1525, 330],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39179, // S-11
        coordinates: [1280, 403, 1346, 445, 1413, 400, 1347, 361],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39180, // S-12
        coordinates: [1350, 360, 1414, 398, 1469, 363, 1404, 328],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39181, // S-13
        coordinates: [1407, 327, 1470, 361, 1521, 327, 1459, 296],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39182, // S-14
        coordinates: [1219, 364, 1278, 402, 1344, 360, 1284, 325],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39183, // S-15
        coordinates: [1287, 324, 1346, 358, 1401, 326, 1344, 293],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39184, // S-16
        coordinates: [1347, 291, 1404, 325, 1455, 294, 1397, 262],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39185, // DS-1
        coordinates: [1021, 651, 1117, 749, 1201, 687, 1099, 599],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39186, // DS-2
        coordinates: [919, 554, 1006, 639, 1087, 589, 996, 509],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39187, // DS-3
        coordinates: [834, 471, 911, 547, 988, 503, 909, 433],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39188, // DT-1
        coordinates: [969, 757, 1025, 816, 1093, 767, 1035, 708],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39189, // DT-2
        coordinates: [902, 685, 963, 752, 1028, 702, 968, 642],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39190, // DT-3
        coordinates: [872, 607, 920, 661, 962, 636, 912, 584],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39191, // DT-4
        coordinates: [786, 563, 832, 614, 898, 575, 850, 527],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39192, // DT-5
        coordinates: [737, 509, 780, 558, 848, 523, 801, 477],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: pavilion,
  },
]

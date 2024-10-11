import allSection from "~/assets/img/map_layouts/jorja/main-alt.webp"
import palmCove from "~/assets/img/map_layouts/jorja/palm-cove.webp"
import sultans from "~/assets/img/map_layouts/jorja/sultan-sofa.webp"
import nirwana from "~/assets/img/map_layouts/jorja/nirwana-alt.webp"
import surdSide from "~/assets/img/map_layouts/jorja/surf-side-alt.webp"
import theKidsZone from "~/assets/img/map_layouts/jorja/the-kids-zone.webp"
import hiddenIsland from "~/assets/img/map_layouts/jorja/hidden-island.webp"
import copacabana from "~/assets/img/map_layouts/jorja/copacabana.webp"
import pavilion from "~/assets/img/map_layouts/jorja/pavilion.webp"
import theMainStage from "~/assets/img/map_layouts/jorja/the-main-stage.webp"

import { Layout, Map, MapAction } from "../types/Map"
import { TABLE_MAP_STATUS } from "../types/Reservation"

export default <Layout[]>[
  {
    id: 0,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 1, // palm cove
        coordinates: [297, 569, 534, 508, 587, 711, 349, 775],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Palm Cove",
        textCoordinates: [248, 755],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 2, // Nirwana
        coordinates: [563, 512, 607, 684, 906, 609, 936, 530, 909, 425],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Nirwana",
        textCoordinates: [625, 735],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 3, // The Main Stage
        coordinates: [
          936, 676, 916, 605, 946, 540, 1086, 505, 1095, 519, 1148, 531, 1194,
          691,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "The Main Stage",
        textCoordinates: [900, 825],
        style: "transform: rotate(-12deg)",
      },
      {
        tableId: 4, // Sultan's
        coordinates: [919, 420, 1063, 386, 1082, 466, 941, 501],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Sultan's",
        textCoordinates: [845, 710],
        style: "transform: rotate(-15deg)",
      },
      {
        tableId: 5, // Surf Side
        coordinates: [
          1120, 391, 1516, 492, 1483, 619, 1453, 675, 1173, 600, 1153, 527,
          1097, 513, 1089, 498,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Surf Side",
        textCoordinates: [1400, 180],
        style: "transform: rotate(14deg)",
      },
      {
        tableId: 6, // Kids Zone
        coordinates: [1509, 174, 1437, 442, 1596, 480, 1667, 215],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Kids Zone",
        textCoordinates: [1600, -120],
        style: "transform: rotate(17deg)",
      },
      {
        tableId: 7, // Hidden Island
        coordinates: [1490, 739, 1514, 650, 1739, 706, 1717, 799],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Hidden Island",
        textCoordinates: [1725, 350],
        style: "transform: rotate(13deg)",
      },
      {
        tableId: 12, // copacabana
        coordinates: [269, 442, 285, 513, 415, 483, 398, 409],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Copacabana",
        textCoordinates: [220, 535],
        style: "transform: rotate(-14deg)",
      },
      {
        tableId: 13, // pavilion
        coordinates: [74, 462, 217, 434, 307, 790, 164, 828],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Pavilion",
        textCoordinates: [25, 640],
        style: "transform: rotate(-14deg)",
      },
    ],
    background: allSection,
    isDefault: true,
  },
  {
    id: 1,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 22956, // LVIP-1
        coordinates: [
          644, 184, 637, 157, 654, 114, 779, 113, 770, 157, 774, 184,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22959, // LVIP-2
        coordinates: [775, 184, 771, 158, 780, 113, 905, 113, 904, 183],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22962, // LVIP-3
        coordinates: [941, 182, 940, 112, 1062, 112, 1070, 154, 1067, 181],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22965, // LVIP-4
        coordinates: [
          1105, 181, 1101, 165, 1099, 111, 1223, 111, 1239, 155, 1234, 181,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22968, // LVIP-5
        coordinates: [
          1235, 181, 1240, 154, 1224, 111, 1346, 110, 1371, 152, 1361, 180,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22971, // LS-1
        coordinates: [587, 383, 582, 368, 598, 324, 678, 326, 665, 383],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22974, // LS-2
        coordinates: [697, 382, 692, 368, 704, 326, 783, 326, 777, 382],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22977, // LS-3
        coordinates: [806, 382, 803, 367, 810, 325, 887, 325, 885, 381],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22980, // LS-4
        coordinates: [914, 380, 915, 324, 991, 324, 993, 380],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22983, // LS-5
        coordinates: [1022, 380, 1019, 323, 1095, 323, 1102, 379],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22986, // LS-6
        coordinates: [1131, 379, 1121, 323, 1201, 322, 1213, 363, 1211, 379],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22989, // LS-7
        coordinates: [1240, 378, 1220, 318, 1303, 317, 1323, 363, 1318, 378],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22992, // LS-8
        coordinates: [1347, 377, 1321, 316, 1407, 316, 1431, 362, 1424, 377],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22995, // LS-9
        coordinates: [
          1456, 376, 1430, 330, 1437, 317, 1513, 316, 1540, 360, 1531, 376,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 22998, // LS-10
        coordinates: [520, 567, 512, 550, 537, 490, 632, 492, 613, 566],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23001, // LS-11
        coordinates: [651, 565, 645, 551, 661, 491, 752, 490, 743, 565],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23004, // LS-12
        coordinates: [780, 564, 776, 548, 787, 488, 875, 488, 872, 563],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23007, // LS-13
        coordinates: [908, 563, 909, 487, 1001, 487, 1003, 563],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23010, // LS-14
        coordinates: [1038, 561, 1034, 486, 1123, 484, 1134, 546, 1130, 561],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23013, // LS-15
        coordinates: [1167, 560, 1151, 481, 1247, 480, 1267, 545, 1260, 560],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23016, // LS-16
        coordinates: [1295, 558, 1271, 480, 1369, 479, 1395, 542, 1386, 558],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23019, // LS-17
        coordinates: [1423, 558, 1391, 478, 1491, 478, 1525, 542, 1515, 558],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23022, // LS-18
        coordinates: [1550, 556, 1509, 478, 1618, 478, 1658, 541, 1646, 557],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23025, // LS-19
        coordinates: [
          480, 717, 469, 701, 499, 616, 599, 615, 608, 626, 586, 713,
        ], // LS-19
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23028, // LS-20
        coordinates: [
          621, 713, 613, 699, 633, 615, 733, 611, 739, 625, 727, 710,
        ], // LS-20
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23031, // LS-21
        coordinates: [764, 709, 758, 694, 768, 610, 868, 607, 868, 707], // LS-21
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 35272, // LS-22
        coordinates: [904, 705, 903, 607, 1005, 604, 1013, 702], // LS-22
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 35275, // LS-23
        coordinates: [
          1048, 701, 1038, 614, 1041, 603, 1140, 602, 1157, 683, 1153, 698,
        ], // LS-23
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39134, // LS-24
        coordinates: [
          1192, 698, 1173, 610, 1178, 599, 1277, 596, 1304, 680, 1296, 696,
        ], // LS-24
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39135, // LS-25
        coordinates: [
          1338, 694, 1308, 609, 1316, 595, 1415, 592, 1452, 675, 1441, 692,
        ], // LS-25
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39136, // LS-26
        coordinates: [
          1483, 691, 1444, 605, 1455, 591, 1555, 589, 1601, 672, 1587, 689,
        ], // LS-26
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39137, // LS-27
        coordinates: [
          414, 893, 400, 879, 439, 771, 551, 769, 561, 780, 534, 888,
        ], // LS-27
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39138, // LS-28
        coordinates: [
          576, 889, 565, 876, 590, 769, 703, 765, 709, 777, 694, 886,
        ], // LS-28
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39139, // LS-29
        coordinates: [
          735, 886, 729, 873, 742, 764, 855, 760, 857, 770, 854, 882,
        ], // LS-29
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39140, // LS-30
        coordinates: [895, 882, 895, 761, 1008, 758, 1018, 878], // LS-30
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39141, // LS-31
        coordinates: [
          1059, 879, 1047, 769, 1050, 757, 1162, 754, 1184, 861, 1178, 875,
        ], // LS-31
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39142, // LS-32
        coordinates: [
          1223, 876, 1199, 766, 1206, 754, 1317, 750, 1351, 858, 1343, 872,
        ], // LS-32
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39143, // LS-33
        coordinates: [
          1389, 873, 1352, 764, 1362, 750, 1474, 747, 1520, 854, 1510, 869,
        ], // LS-33
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39144, // LS-34
        coordinates: [
          1555, 868, 1507, 759, 1520, 746, 1630, 743, 1691, 851, 1675, 864,
        ], // LS-34
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 39145, // LS-35
      //   coordinates: [549, 349, 618, 348, 625, 359, 615, 416, 539, 417], // LS-35
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 39146, // LS-36
      //   coordinates: [529, 438, 601, 436, 609, 446, 596, 511, 515, 511], // LS-36
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      {
        tableId: 39147, // LS-37
        coordinates: [
          317, 569, 410, 568, 440, 500, 432, 484, 334, 483, 306, 555,
        ], // LS-37
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39148, // LS-38
        coordinates: [
          358, 685, 395, 603, 382, 586, 291, 586, 254, 671, 264, 686,
        ], // LS-38
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39149, // LS-39
        coordinates: [
          292, 828, 338, 726, 323, 711, 219, 712, 170, 814, 185, 828,
        ], // LS-39
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: palmCove,
  },
  {
    id: 2,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23034, // MVIP-1
        coordinates: [
          462, 286, 450, 264, 476, 219, 595, 219, 594, 268, 585, 286,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23037, // MVIP-2
        coordinates: [
          618, 285, 611, 263, 628, 219, 749, 219, 742, 264, 745, 285,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23040, // MVIP-3
        coordinates: [
          746, 285, 743, 264, 750, 219, 876, 219, 875, 268, 873, 285,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23043, // MVIP-4
        coordinates: [906, 285, 906, 218, 1032, 219, 1035, 264, 1033, 285],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23046, // MVIP-5
        coordinates: [
          1035, 285, 1037, 264, 1034, 219, 1155, 219, 1165, 264, 1160, 284,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23049, // MVIP-6
        coordinates: [
          1194, 284, 1189, 267, 1188, 221, 1309, 218, 1327, 263, 1321, 284,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23052, // MVIP-7
        coordinates: [
          1322, 284, 1328, 263, 1310, 218, 1433, 218, 1458, 262, 1448, 284,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23055, // MVIP-8
        coordinates: [
          1480, 283, 1471, 266, 1465, 218, 1586, 218, 1617, 261, 1604, 283,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // MID DAYBED
      {
        tableId: 23067, // MS-1
        coordinates: [
          400, 479, 392, 465, 416, 419, 476, 419, 484, 431, 466, 479,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23070, // MS-2
        coordinates: [
          503, 477, 497, 465, 515, 421, 578, 422, 583, 430, 567, 477,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23073, // MS-3
        coordinates: [
          621, 478, 617, 463, 634, 418, 696, 419, 699, 432, 687, 478,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23076, // MS-4
        coordinates: [725, 476, 722, 464, 732, 419, 799, 420, 791, 476],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23079, // MS-5
        coordinates: [845, 476, 847, 418, 915, 418, 913, 476],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 23082, // MS-6
      //   coordinates: [946, 527, 956, 583, 1036, 579, 1027, 521],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23637, // MS-7
      //   coordinates: [
      //     1097, 514, 1095, 537, 1108, 571, 1184, 567, 1185, 543, 1173, 510,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23634, // MS-8
      //   coordinates: [
      //     1244, 502, 1244, 520, 1257, 558, 1332, 553, 1334, 530, 1320, 497,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23628, // MS-9
      //   coordinates: [
      //     1385, 494, 1382, 511, 1401, 549, 1474, 544, 1477, 522, 1461, 488,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23631, // MS-10
      //   coordinates: [
      //     1530, 484, 1529, 502, 1550, 539, 1624, 534, 1625, 511, 1608, 478,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23430, // MS-11
      //   coordinates: [
      //     1673, 473, 1671, 491, 1695, 529, 1765, 524, 1769, 502, 1749, 469,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // }, // 12 skip, table tidak ada
      {
        tableId: 23103, // MS-13
        coordinates: [
          322, 558, 313, 546, 342, 493, 407, 491, 414, 505, 393, 558,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23106, // MS-14
        coordinates: [
          433, 557, 425, 545, 449, 492, 515, 492, 520, 503, 503, 557,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23109, // MS-15
        coordinates: [
          538, 556, 532, 544, 547, 495, 613, 495, 618, 505, 606, 556,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23112, // MS-16
        coordinates: [
          648, 556, 643, 543, 658, 492, 724, 493, 727, 502, 718, 556,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23115, // MS-17
        coordinates: [761, 555, 759, 541, 769, 493, 836, 493, 832, 555],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23118, // MS-18
        coordinates: [865, 555, 867, 491, 939, 490, 938, 554],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23151, // MS-29
        coordinates: [279, 678, 314, 602, 401, 603, 368, 679],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23154, // MS-30
        coordinates: [396, 678, 427, 602, 511, 605, 486, 679],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23157, // MS-31
        coordinates: [515, 679, 538, 603, 623, 603, 604, 679],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23160, // MS-32
        coordinates: [632, 678, 651, 602, 735, 604, 722, 678],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23163, // MS-33
        coordinates: [753, 677, 764, 603, 846, 604, 840, 678],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23166, // MS-34
        coordinates: [872, 676, 876, 603, 957, 604, 958, 677],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 23169, // MS-35
      //   coordinates: [1044, 607, 1040, 526, 1130, 525, 1140, 606],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24018, // MS-36
      //   coordinates: [1175, 606, 1164, 525, 1255, 525, 1272, 606],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24021, // MS-37
      //   coordinates: [1306, 605, 1286, 524, 1378, 524, 1405, 605],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24024, // MS-38
      //   coordinates: [1436, 605, 1409, 524, 1502, 523, 1535, 604],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      {
        tableId: 23193, // MS-43
        coordinates: [284, 788, 323, 702, 418, 703, 384, 789],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23196, // MS-44
        coordinates: [413, 788, 446, 702, 537, 703, 511, 789],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23199, // MS-45
        coordinates: [541, 787, 567, 701, 657, 702, 638, 788],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23202, // MS-46
        coordinates: [670, 787, 688, 700, 779, 701, 766, 788],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23205, // MS-47
        coordinates: [799, 787, 808, 700, 899, 701, 894, 788],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 23208, // MS-48
      //   coordinates: [981, 729, 980, 635, 1078, 635, 1085, 728],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 23211, // MS-49
      //   coordinates: [1123, 728, 1114, 635, 1212, 634, 1229, 728],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24030, // MS-50
      //   coordinates: [1265, 727, 1246, 633, 1347, 633, 1371, 727],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24033, // MS-51
      //   coordinates: [1407, 728, 1379, 633, 1480, 632, 1515, 727],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
    ],
    background: nirwana,
  },
  {
    id: 3,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 24492, // BSTGL
        coordinates: [
          592, 358, 685, 406, 687, 432, 652, 445, 752, 510, 800, 488, 862, 526,
          913, 501, 913, 453, 870, 431, 869, 376, 922, 355, 922, 338, 678, 280,
          580, 306, 580, 306,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24495, // BSTGR
        coordinates: [
          1354, 351, 1259, 408, 1257, 430, 1292, 443, 1196, 508, 1148, 484,
          1088, 520, 1036, 498, 1034, 454, 1072, 434, 1074, 374, 1026, 355,
          1026, 339, 1268, 280, 1362, 304,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: theMainStage,
  },
  {
    id: 4,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23058, // VVIP-1
        coordinates: [468, 370, 447, 328, 459, 240, 707, 207, 730, 329],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23061, // VVIP-2
        coordinates: [791, 318, 767, 199, 991, 169, 1030, 244, 1028, 284],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23064, // VVIP-3
        coordinates: [
          1084, 273, 1067, 244, 1044, 162, 1250, 134, 1310, 201, 1298, 241,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: sultans,
  },
  {
    id: 5,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23232, // RVIP-1
        coordinates: [
          463, 149, 456, 130, 501, 108, 559, 125, 562, 136, 532, 152, 534, 158,
          522, 167,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23235, // RVIP-2
        coordinates: [
          540, 171, 534, 153, 576, 129, 641, 146, 601, 171, 604, 190,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23238, // RVIP-3
        coordinates: [
          605, 190, 602, 172, 642, 147, 711, 165, 713, 180, 689, 196, 690, 200,
          673, 211,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23241, // RVIP-4
        coordinates: [
          696, 216, 692, 196, 731, 170, 805, 190, 769, 218, 770, 238,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23244, // RVIP-5
        coordinates: [
          771, 238, 770, 219, 806, 191, 885, 212, 886, 230, 851, 262,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23247, // RVIP-6
        coordinates: [
          876, 267, 876, 246, 910, 217, 993, 240, 993, 254, 957, 293,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23250, // RVIP-7
        coordinates: [
          1130, 340, 1132, 318, 1159, 282, 1244, 306, 1240, 327, 1216, 365,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23253, // RVIP-8
        coordinates: [1252, 374, 1256, 354, 1278, 314, 1372, 339, 1347, 402],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23256, // RVIP-9
        coordinates: [1385, 412, 1409, 349, 1511, 376, 1501, 422, 1489, 443],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // RIGHT DAYBEDS
      {
        tableId: 23259, // RS-1
        coordinates: [313, 264, 353, 280, 399, 254, 359, 237],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23262, // RS-2
        coordinates: [362, 281, 404, 298, 449, 271, 408, 254],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23265, // RS-3
        coordinates: [414, 301, 458, 272, 501, 288, 457, 318],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23268, // RS-4
        coordinates: [467, 321, 511, 291, 555, 308, 512, 339],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23271, // RS-5
        coordinates: [562, 356, 605, 323, 652, 341, 611, 375],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23274, // RS-6
        coordinates: [624, 379, 665, 344, 715, 363, 674, 399],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23277, // RS-7
        coordinates: [689, 403, 729, 366, 781, 385, 742, 424],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23280, // RS-8
        coordinates: [758, 429, 797, 390, 851, 410, 814, 449],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23283, // RS-9
        coordinates: [1038, 532, 1070, 483, 1135, 508, 1107, 558],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23286, // RS-10
        coordinates: [1126, 564, 1154, 513, 1224, 538, 1198, 590],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23289, // RS-11
        coordinates: [1220, 598, 1243, 544, 1318, 571, 1297, 627],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23292, // RS-12
        coordinates: [1320, 634, 1339, 577, 1418, 606, 1401, 664],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // BOTTOM DAY BEDS
      // {
      //   tableId: 24228, // RS-13
      //   coordinates: [343, 440, 396, 403, 443, 424, 392, 462],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      {
        tableId: 24225, // RS-14
        coordinates: [343, 440, 396, 403, 443, 424, 392, 462],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24222, // RS-15
        coordinates: [404, 467, 456, 427, 504, 450, 455, 491],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24219, // RS-16
        coordinates: [468, 495, 518, 454, 569, 476, 520, 519],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24216, // RS-17
        coordinates: [536, 526, 586, 482, 639, 506, 591, 551],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24213, // RS-18
        coordinates: [609, 559, 656, 511, 713, 537, 666, 585],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23313, // RS-19
        coordinates: [686, 592, 731, 543, 792, 569, 748, 620],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23316, // RS-20
        coordinates: [769, 629, 813, 577, 877, 605, 836, 660],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23319, // RS-21
        coordinates: [859, 669, 900, 613, 967, 642, 929, 701],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23322, // RS-22
        coordinates: [954, 712, 993, 650, 1066, 683, 1029, 747],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23325, // RS-23
        coordinates: [1057, 758, 1091, 692, 1170, 725, 1139, 794],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23328, // RS-24
        coordinates: [1169, 807, 1199, 736, 1283, 772, 1257, 847],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23331, // RS-25
        coordinates: [1291, 862, 1315, 785, 1405, 823, 1387, 905],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 24231, // RS-26
      //   coordinates: [103, 539, 50, 586, 133, 612, 186, 562],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 24243, // RS-27
      //   coordinates: [202, 565, 150, 612, 237, 639, 286, 587],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      {
        tableId: 24246, // RS-28
        coordinates: [296, 506, 353, 464, 403, 488, 345, 531],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24249, // RS-29
        coordinates: [360, 537, 416, 494, 467, 518, 412, 565],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24240, // RS-30
        coordinates: [426, 570, 482, 523, 537, 550, 483, 599],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24237, // RS-31
        coordinates: [498, 606, 553, 556, 611, 583, 558, 636],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24234, // RS-32
        coordinates: [575, 645, 630, 591, 690, 620, 640, 676],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23355, // RS-33
        coordinates: [655, 683, 706, 625, 769, 655, 721, 715],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23358, // RS-34
        coordinates: [749, 730, 798, 667, 867, 700, 821, 764],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23361, // RS-35
        coordinates: [846, 777, 892, 709, 966, 745, 923, 815],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23364, // RS-36
        coordinates: [951, 829, 993, 754, 1073, 791, 1034, 869],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23367, // RS-37
        coordinates: [1065, 885, 1102, 806, 1188, 845, 1156, 929],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23370, // RS-38
        coordinates: [1189, 946, 1221, 859, 1314, 903, 1289, 993],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: surdSide,
  },
  {
    id: 6,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 24393, // POOL-1
        coordinates: [
          816, 154, 816, 137, 834, 112, 889, 120, 890, 132, 873, 161,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24396, // POOL-2
        coordinates: [727, 155, 729, 112, 787, 110, 788, 154],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24399, // POOL-3
        coordinates: [
          452, 355, 447, 338, 461, 295, 537, 289, 540, 303, 529, 350,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24402, // POOL-4
        coordinates: [
          442, 440, 437, 432, 440, 373, 517, 359, 526, 372, 526, 426,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24405, // POOL-5
        coordinates: [
          454, 530, 449, 522, 439, 457, 521, 433, 527, 440, 544, 504,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24408, // POOL-6
        coordinates: [482, 641, 454, 562, 545, 525, 579, 600],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24411, // POOL-7
        coordinates: [536, 751, 493, 666, 589, 617, 636, 697],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24414, // POOL-8
        coordinates: [615, 876, 553, 786, 648, 720, 715, 803],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24417, // POOL-9
        coordinates: [738, 1003, 652, 916, 742, 825, 830, 904],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: theKidsZone,
  },
  {
    id: 7,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 23373, // ISLAND-1
        coordinates: [511, 620, 577, 783, 765, 686, 683, 544],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23376, // ISLAND-2
        coordinates: [722, 528, 869, 465, 962, 579, 805, 659],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23379, // ISLAND-3
        coordinates: [1081, 522, 981, 417, 1085, 372, 1190, 468],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23382, // ISLAND-4
        coordinates: [1224, 452, 1115, 359, 1206, 320, 1317, 405],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23385, // ISLAND-5
        coordinates: [1346, 390, 1235, 308, 1317, 273, 1429, 349],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
    ],
    background: hiddenIsland,
  },
  {
    id: 12,
    ratio: "0 0 1920 1080",
    maps: <Map[]>[
      {
        tableId: 39155, // COPA-1
        coordinates: [
          330, 478, 313, 442, 375, 333, 548, 333, 557, 364, 516, 478,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39156, // COPA-2
        coordinates: [
          579, 477, 569, 440, 607, 329, 780, 329, 784, 362, 768, 476,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39157, // COPA-3
        coordinates: [832, 476, 829, 436, 840, 331, 1017, 330, 1026, 475],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39158, // COPA-4
        coordinates: [
          1092, 473, 1075, 353, 1080, 325, 1255, 325, 1294, 435, 1284, 472,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39159, // COPA-5
        coordinates: [
          1354, 475, 1310, 358, 1321, 325, 1495, 326, 1561, 437, 1545, 474,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39160, // COPA-6
        coordinates: [
          273, 831, 246, 793, 336, 608, 557, 609, 568, 640, 515, 829,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39161, // COPA-7
        coordinates: [598, 834, 584, 794, 631, 606, 860, 608, 848, 832],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39162, // COPA-8
        coordinates: [933, 836, 933, 605, 1163, 605, 1197, 796, 1186, 835],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 39163, // COPA-9
        coordinates: [
          1281, 839, 1232, 640, 1245, 605, 1473, 605, 1556, 798, 1537, 837,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // {
      //   tableId: 39164, // COPA-10
      //   coordinates: [
      //     421, 828, 401, 810, 456, 659, 616, 660, 627, 679, 592, 827,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 39165, // COPA-11
      //   coordinates: [
      //     653, 835, 639, 816, 671, 665, 831, 667, 836, 683, 823, 835,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 39166, // COPA-12
      //   coordinates: [879, 842, 886, 672, 1051, 673, 1060, 842],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 39167, // COPA-13
      //   coordinates: [
      //     1117, 853, 1100, 694, 1108, 678, 1268, 679, 1301, 833, 1296, 852,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
      // {
      //   tableId: 39168, // COPA-14
      //   coordinates: [
      //     1353, 861, 1315, 700, 1329, 684, 1489, 685, 1547, 841, 1529, 861,
      //   ],
      //   shape: "polygon",
      //   status: TABLE_MAP_STATUS.Unknown,
      //   table: null,
      // },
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

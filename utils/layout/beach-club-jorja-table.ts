import allSection from "~/assets/img/map_layouts/jorja/main.webp"
import palmCove from "~/assets/img/map_layouts/jorja/palm-cove.webp"
import sultans from "~/assets/img/map_layouts/jorja/sultan-sofa.webp"
import nirwana from "~/assets/img/map_layouts/jorja/nirwana.webp"
import surdSide from "~/assets/img/map_layouts/jorja/surf-side.webp"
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
        coordinates: [325, 791, 287, 557, 542, 488, 592, 722],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Palm Cove",
        textCoordinates: [248, 755],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 2, // Nirwana
        coordinates: [
          622, 706, 573, 486, 918, 394, 952, 508, 876, 590, 900, 676,
        ],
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
          986, 660, 964, 578, 992, 532, 1158, 490, 1204, 513, 1259, 667,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "The Main Stage",
        textCoordinates: [900, 900],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 4, // Sultan's
        coordinates: [936, 383, 1090, 342, 1118, 429, 960, 472],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Sultan's",
        textCoordinates: [875, 700],
        style: "transform: rotate(-16deg)",
      },
      {
        tableId: 5, // Surf Side
        coordinates: [1151, 350, 1545, 437, 1530, 560, 1125, 473],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Surf Side",
        textCoordinates: [1400, 220],
        style: "transform: rotate(10deg)",
      },
      {
        tableId: 6, // Kids Zone
        coordinates: [
          1441, 387, 1647, 431, 1674, 163, 1517, 133, 1494, 155, 1492, 176,
          1470, 169,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Kids Zone",
        textCoordinates: [1600, -180],
        style: "transform: rotate(17deg)",
      },
      {
        tableId: 7, // Hidden Island
        coordinates: [1560, 707, 1570, 608, 1826, 671, 1820, 762],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Hidden Island",
        textCoordinates: [1825, 300],
        style: "transform: rotate(13deg)",
      },
      {
        tableId: 12, // copacabana
        coordinates: [252, 417, 265, 510, 419, 470, 400, 376],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Copacabana",
        textCoordinates: [220, 520],
        style: "transform: rotate(-14deg)",
      },
      {
        tableId: 13, // pavilion
        coordinates: [49, 449, 201, 414, 262, 817, 94, 864],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Reservation,
        action: MapAction.CHANGE_MAP,
        area: "Pavilion",
        textCoordinates: [0, 640],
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
          441, 174, 428, 148, 454, 98, 590, 98, 591, 112, 586, 156, 579, 174,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23037, // MVIP-2
        coordinates: [616, 173, 607, 148, 625, 99, 762, 98, 754, 149, 757, 173],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23040, // MVIP-3
        coordinates: [758, 173, 755, 149, 763, 98, 903, 98, 902, 173],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23043, // MVIP-4
        coordinates: [938, 172, 938, 98, 1076, 97, 1082, 149, 1080, 172],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23046, // MVIP-5
        coordinates: [
          1081, 172, 1083, 148, 1077, 97, 1215, 97, 1229, 146, 1222, 171,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23049, // MVIP-6
        coordinates: [
          1257, 170, 1252, 152, 1249, 97, 1388, 97, 1409, 147, 1400, 170,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23052, // MVIP-7
        coordinates: [
          1401, 170, 1411, 146, 1390, 97, 1526, 96, 1556, 145, 1542, 169,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23055, // MVIP-8
        coordinates: [
          1578, 170, 1567, 152, 1560, 97, 1695, 95, 1733, 144, 1715, 169,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // MID DAYBED
      {
        tableId: 23067, // MS-1
        coordinates: [
          384, 385, 376, 372, 400, 322, 469, 322, 476, 333, 457, 384,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23070, // MS-2
        coordinates: [
          496, 384, 488, 371, 508, 325, 580, 325, 585, 334, 569, 384,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23073, // MS-3
        coordinates: [
          631, 382, 626, 368, 641, 322, 710, 323, 713, 330, 704, 382,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23076, // MS-4
        coordinates: [743, 382, 739, 367, 750, 319, 822, 319, 817, 382],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23079, // MS-5
        coordinates: [879, 382, 879, 319, 952, 320, 953, 382],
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
          294, 486, 284, 473, 314, 415, 386, 416, 397, 430, 375, 486,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23106, // MS-14
        coordinates: [
          406, 486, 397, 473, 421, 414, 497, 416, 501, 427, 483, 486,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23109, // MS-15
        coordinates: [
          517, 486, 509, 473, 529, 416, 602, 417, 608, 428, 595, 485,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23112, // MS-16
        coordinates: [
          628, 485, 622, 471, 638, 416, 711, 417, 714, 428, 706, 485,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23115, // MS-17
        coordinates: [739, 485, 735, 470, 745, 416, 825, 417, 821, 485],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23118, // MS-18
        coordinates: [848, 485, 851, 412, 930, 413, 931, 485],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23151, // MS-29
        coordinates: [254, 611, 292, 528, 382, 530, 385, 535, 354, 611],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23154, // MS-30
        coordinates: [385, 609, 417, 528, 507, 529, 510, 534, 486, 610],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23157, // MS-31
        coordinates: [519, 609, 542, 529, 632, 529, 634, 533, 616, 609],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23160, // MS-32
        coordinates: [649, 608, 666, 527, 758, 528, 748, 609],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23163, // MS-33
        coordinates: [782, 607, 791, 527, 882, 527, 878, 608],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23166, // MS-34
        coordinates: [913, 608, 915, 526, 1006, 526, 1009, 608],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23169, // MS-35
        coordinates: [1044, 607, 1040, 526, 1130, 525, 1140, 606],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24018, // MS-36
        coordinates: [1175, 606, 1164, 525, 1255, 525, 1272, 606],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24021, // MS-37
        coordinates: [1306, 605, 1286, 524, 1378, 524, 1405, 605],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24024, // MS-38
        coordinates: [1436, 605, 1409, 524, 1502, 523, 1535, 604],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23193, // MS-43
        coordinates: [264, 732, 304, 637, 411, 638, 379, 732],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23196, // MS-44
        coordinates: [408, 732, 441, 636, 544, 636, 516, 732],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23199, // MS-45
        coordinates: [552, 731, 576, 637, 677, 637, 660, 731],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23202, // MS-46
        coordinates: [696, 730, 711, 636, 810, 636, 801, 730],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23205, // MS-47
        coordinates: [839, 730, 845, 635, 943, 635, 943, 729],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23208, // MS-48
        coordinates: [981, 729, 980, 635, 1078, 635, 1085, 728],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23211, // MS-49
        coordinates: [1123, 728, 1114, 635, 1212, 634, 1229, 728],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24030, // MS-50
        coordinates: [1265, 727, 1246, 633, 1347, 633, 1371, 727],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 24033, // MS-51
        coordinates: [1407, 728, 1379, 633, 1480, 632, 1515, 727],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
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
          371, 208, 360, 187, 409, 158, 481, 176, 486, 190, 454, 211, 457, 216,
          442, 227,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23235, // RVIP-2
        coordinates: [
          465, 233, 456, 211, 503, 180, 579, 199, 538, 232, 544, 253,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23238, // RVIP-3
        coordinates: [
          545, 253, 540, 233, 580, 200, 663, 219, 667, 239, 627, 275,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23241, // RVIP-4
        coordinates: [
          652, 280, 647, 259, 687, 223, 773, 245, 738, 282, 740, 303,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23244, // RVIP-5
        coordinates: [
          741, 303, 739, 283, 775, 245, 868, 267, 868, 292, 838, 329,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23247, // RVIP-6
        coordinates: [
          866, 334, 864, 312, 896, 273, 994, 297, 994, 313, 966, 360,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23250, // RVIP-7
        coordinates: [
          1159, 409, 1162, 387, 1182, 341, 1279, 365, 1277, 378, 1257, 435,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23253, // RVIP-8
        coordinates: [1297, 443, 1317, 374, 1422, 398, 1414, 452, 1405, 471],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23256, // RVIP-9
        coordinates: [
          1446, 482, 1451, 422, 1463, 408, 1576, 435, 1577, 493, 1562, 513,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      // RIGHT DAYBEDS
      {
        tableId: 23259, // RS-1
        coordinates: [208, 362, 260, 325, 312, 342, 261, 380],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23262, // RS-2
        coordinates: [271, 382, 320, 344, 372, 361, 323, 400],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23265, // RS-3
        coordinates: [335, 403, 383, 363, 436, 381, 389, 422],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23268, // RS-4
        coordinates: [401, 426, 449, 384, 504, 402, 456, 447],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23271, // RS-5
        coordinates: [518, 463, 563, 419, 620, 439, 578, 485],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23274, // RS-6
        coordinates: [594, 489, 636, 442, 696, 461, 658, 510],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23277, // RS-7
        coordinates: [673, 514, 714, 466, 776, 486, 740, 537],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23280, // RS-8
        coordinates: [757, 542, 795, 490, 860, 513, 825, 566],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23283, // RS-9
        coordinates: [1092, 652, 1117, 590, 1193, 614, 1174, 678],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23286, // RS-10
        coordinates: [1195, 685, 1214, 620, 1294, 646, 1280, 714],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23289, // RS-11
        coordinates: [1303, 721, 1317, 653, 1402, 679, 1393, 750],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 23292, // RS-12
        coordinates: [1418, 758, 1425, 686, 1516, 714, 1514, 790],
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

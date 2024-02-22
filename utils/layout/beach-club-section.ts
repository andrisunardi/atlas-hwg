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
      },
      {
        tableId: 2802, // MS POOL STAGE
        coordinates: [
          1599, 649, 1625, 704, 1726, 698, 1703, 715, 1733, 773, 1840, 767,
          1806, 707, 1846, 688, 1815, 633,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "MS POOL STAGE",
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
          454, 285, 202, 490, 213, 530, 472, 686, 568, 594, 557, 553, 466, 489,
          506, 345, 498, 309,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
      },
      {
        tableId: 2910, // BSTGR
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
        tableId: 2733, //VVIP
        coordinates: [
          340, 319, 290, 440, 302, 503, 1651, 521, 1662, 461, 1619, 336,
        ],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "VVIP",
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
      },
      {
        tableId: 2907, // RVIP 3
        coordinates: [1362, 308, 1336, 355, 1335, 382, 1794, 477, 1814, 396],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RVIP 3",
      },
      // RIGHT DAYBEDS
      {
        tableId: 3025, // RS LAGOON 1
        coordinates: [171, 308, 126, 343, 480, 427, 521, 386],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RS LAGOON 1",
      },
      {
        tableId: 2745, // RS LAGOON 2
        coordinates: [597, 404, 556, 447, 957, 538, 990, 492],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
        // area: "RS LAGOON 2",
      },
      {
        tableId: 2904, // RS LAGOON 3
        coordinates: [1269, 556, 1243, 605, 1714, 715, 1731, 659],
        shape: "polygon",
        status: TABLE_MAP_STATUS.Unknown,
        table: null,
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
      },
    ],
    background: poolbarSection,
  },
]

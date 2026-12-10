import { a0 as sanitize_props, a1 as rest_props, a2 as fallback, a3 as attributes, a4 as clsx, a5 as ensure_array_like, a6 as element, a7 as slot, a8 as bind_props, a9 as spread_props, aa as attr_class, ab as attr, ac as attr_style, e as escape_html, $ as derived } from "../../chunks/index.js";
/**
 * @license lucide-svelte v0.475.0 - ISC
 *
 * ISC License
 * 
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 * 
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 * 
 */
const defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function Icon($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const $$restProps = rest_props($$sanitized_props, [
    "name",
    "color",
    "size",
    "strokeWidth",
    "absoluteStrokeWidth",
    "iconNode"
  ]);
  $$renderer.component(($$renderer2) => {
    let name = fallback($$props["name"], void 0);
    let color = fallback($$props["color"], "currentColor");
    let size = fallback($$props["size"], 24);
    let strokeWidth = fallback($$props["strokeWidth"], 2);
    let absoluteStrokeWidth = fallback($$props["absoluteStrokeWidth"], false);
    let iconNode = fallback($$props["iconNode"], () => [], true);
    const mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && array.indexOf(className) === index;
    }).join(" ");
    $$renderer2.push(`<svg${attributes(
      {
        ...defaultAttributes,
        ...$$restProps,
        width: size,
        height: size,
        stroke: color,
        "stroke-width": absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        class: clsx(mergeClasses("lucide-icon", "lucide", name ? `lucide-${name}` : "", $$sanitized_props.class))
      },
      void 0,
      void 0,
      void 0,
      3
    )}><!--[-->`);
    const each_array = ensure_array_like(iconNode);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let [tag, attrs] = each_array[$$index];
      element($$renderer2, tag, () => {
        $$renderer2.push(`${attributes({ ...attrs }, void 0, void 0, void 0, 3)}`);
      });
    }
    $$renderer2.push(`<!--]--><!--[-->`);
    slot($$renderer2, $$props, "default", {});
    $$renderer2.push(`<!--]--></svg>`);
    bind_props($$props, {
      name,
      color,
      size,
      strokeWidth,
      absoluteStrokeWidth,
      iconNode
    });
  });
}
function Arrow_right($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "M5 12h14" }],
    ["path", { "d": "m12 5 7 7-7 7" }]
  ];
  Icon($$renderer, spread_props([
    { name: "arrow-right" },
    $$sanitized_props,
    {
      /**
       * @component @name ArrowRight
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNSAxMmgxNCIgLz4KICA8cGF0aCBkPSJtMTIgNSA3IDctNyA3IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/arrow-right
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Arrow_up_down($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "m21 16-4 4-4-4" }],
    ["path", { "d": "M17 20V4" }],
    ["path", { "d": "m3 8 4-4 4 4" }],
    ["path", { "d": "M7 4v16" }]
  ];
  Icon($$renderer, spread_props([
    { name: "arrow-up-down" },
    $$sanitized_props,
    {
      /**
       * @component @name ArrowUpDown
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMjEgMTYtNCA0LTQtNCIgLz4KICA8cGF0aCBkPSJNMTcgMjBWNCIgLz4KICA8cGF0aCBkPSJtMyA4IDQtNCA0IDQiIC8+CiAgPHBhdGggZD0iTTcgNHYxNiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/arrow-up-down
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Bell($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "M10.268 21a2 2 0 0 0 3.464 0" }],
    [
      "path",
      {
        "d": "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "bell" },
    $$sanitized_props,
    {
      /**
       * @component @name Bell
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAuMjY4IDIxYTIgMiAwIDAgMCAzLjQ2NCAwIiAvPgogIDxwYXRoIGQ9Ik0zLjI2MiAxNS4zMjZBMSAxIDAgMCAwIDQgMTdoMTZhMSAxIDAgMCAwIC43NC0xLjY3M0MxOS40MSAxMy45NTYgMTggMTIuNDk5IDE4IDhBNiA2IDAgMCAwIDYgOGMwIDQuNDk5LTEuNDExIDUuOTU2LTIuNzM4IDcuMzI2IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/bell
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Briefcase($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      { "d": "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }
    ],
    [
      "rect",
      { "width": "20", "height": "14", "x": "2", "y": "6", "rx": "2" }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "briefcase" },
    $$sanitized_props,
    {
      /**
       * @component @name Briefcase
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTYgMjBWNGEyIDIgMCAwIDAtMi0yaC00YTIgMiAwIDAgMC0yIDJ2MTYiIC8+CiAgPHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjE0IiB4PSIyIiB5PSI2IiByeD0iMiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/briefcase
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Clock($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["circle", { "cx": "12", "cy": "12", "r": "10" }],
    ["polyline", { "points": "12 6 12 12 16 14" }]
  ];
  Icon($$renderer, spread_props([
    { name: "clock" },
    $$sanitized_props,
    {
      /**
       * @component @name Clock
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8cG9seWxpbmUgcG9pbnRzPSIxMiA2IDEyIDEyIDE2IDE0IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/clock
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Compass($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
      }
    ],
    ["circle", { "cx": "12", "cy": "12", "r": "10" }]
  ];
  Icon($$renderer, spread_props([
    { name: "compass" },
    $$sanitized_props,
    {
      /**
       * @component @name Compass
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTYuMjQgNy43Ni0xLjgwNCA1LjQxMWEyIDIgMCAwIDEtMS4yNjUgMS4yNjVMNy43NiAxNi4yNGwxLjgwNC01LjQxMWEyIDIgMCAwIDEgMS4yNjUtMS4yNjV6IiAvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/compass
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Ellipsis($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["circle", { "cx": "12", "cy": "12", "r": "1" }],
    ["circle", { "cx": "19", "cy": "12", "r": "1" }],
    ["circle", { "cx": "5", "cy": "12", "r": "1" }]
  ];
  Icon($$renderer, spread_props([
    { name: "ellipsis" },
    $$sanitized_props,
    {
      /**
       * @component @name Ellipsis
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxIiAvPgogIDxjaXJjbGUgY3g9IjE5IiBjeT0iMTIiIHI9IjEiIC8+CiAgPGNpcmNsZSBjeD0iNSIgY3k9IjEyIiByPSIxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/ellipsis
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Footprints($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"
      }
    ],
    [
      "path",
      {
        "d": "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"
      }
    ],
    ["path", { "d": "M16 17h4" }],
    ["path", { "d": "M4 13h4" }]
  ];
  Icon($$renderer, spread_props([
    { name: "footprints" },
    $$sanitized_props,
    {
      /**
       * @component @name Footprints
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCAxNnYtMi4zOEM0IDExLjUgMi45NyAxMC41IDMgOGMuMDMtMi43MiAxLjQ5LTYgNC41LTZDOS4zNyAyIDEwIDMuOCAxMCA1LjVjMCAzLjExLTIgNS42Ni0yIDguNjhWMTZhMiAyIDAgMSAxLTQgMFoiIC8+CiAgPHBhdGggZD0iTTIwIDIwdi0yLjM4YzAtMi4xMiAxLjAzLTMuMTIgMS01LjYyLS4wMy0yLjcyLTEuNDktNi00LjUtNkMxNC42MyA2IDE0IDcuOCAxNCA5LjVjMCAzLjExIDIgNS42NiAyIDguNjhWMjBhMiAyIDAgMSAwIDQgMFoiIC8+CiAgPHBhdGggZD0iTTE2IDE3aDQiIC8+CiAgPHBhdGggZD0iTTQgMTNoNCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/footprints
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Gauge($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "m12 14 4-4" }],
    ["path", { "d": "M3.34 19a10 10 0 1 1 17.32 0" }]
  ];
  Icon($$renderer, spread_props([
    { name: "gauge" },
    $$sanitized_props,
    {
      /**
       * @component @name Gauge
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTIgMTQgNC00IiAvPgogIDxwYXRoIGQ9Ik0zLjM0IDE5YTEwIDEwIDAgMSAxIDE3LjMyIDAiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/gauge
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Info($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["circle", { "cx": "12", "cy": "12", "r": "10" }],
    ["path", { "d": "M12 16v-4" }],
    ["path", { "d": "M12 8h.01" }]
  ];
  Icon($$renderer, spread_props([
    { name: "info" },
    $$sanitized_props,
    {
      /**
       * @component @name Info
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8cGF0aCBkPSJNMTIgMTZ2LTQiIC8+CiAgPHBhdGggZD0iTTEyIDhoLjAxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/info
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Layout_grid($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "rect",
      { "width": "7", "height": "7", "x": "3", "y": "3", "rx": "1" }
    ],
    [
      "rect",
      { "width": "7", "height": "7", "x": "14", "y": "3", "rx": "1" }
    ],
    [
      "rect",
      { "width": "7", "height": "7", "x": "14", "y": "14", "rx": "1" }
    ],
    [
      "rect",
      { "width": "7", "height": "7", "x": "3", "y": "14", "rx": "1" }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "layout-grid" },
    $$sanitized_props,
    {
      /**
       * @component @name LayoutGrid
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI3IiB4PSIzIiB5PSIzIiByeD0iMSIgLz4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI3IiB4PSIxNCIgeT0iMyIgcng9IjEiIC8+CiAgPHJlY3Qgd2lkdGg9IjciIGhlaWdodD0iNyIgeD0iMTQiIHk9IjE0IiByeD0iMSIgLz4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI3IiB4PSIzIiB5PSIxNCIgcng9IjEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/layout-grid
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Map_pin($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
      }
    ],
    ["circle", { "cx": "12", "cy": "10", "r": "3" }]
  ];
  Icon($$renderer, spread_props([
    { name: "map-pin" },
    $$sanitized_props,
    {
      /**
       * @component @name MapPin
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAgMTBjMCA0Ljk5My01LjUzOSAxMC4xOTMtNy4zOTkgMTEuNzk5YTEgMSAwIDAgMS0xLjIwMiAwQzkuNTM5IDIwLjE5MyA0IDE0Ljk5MyA0IDEwYTggOCAwIDAgMSAxNiAwIiAvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTAiIHI9IjMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/map-pin
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Map($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"
      }
    ],
    ["path", { "d": "M15 5.764v15" }],
    ["path", { "d": "M9 3.236v15" }]
  ];
  Icon($$renderer, spread_props([
    { name: "map" },
    $$sanitized_props,
    {
      /**
       * @component @name Map
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTQuMTA2IDUuNTUzYTIgMiAwIDAgMCAxLjc4OCAwbDMuNjU5LTEuODNBMSAxIDAgMCAxIDIxIDQuNjE5djEyLjc2NGExIDEgMCAwIDEtLjU1My44OTRsLTQuNTUzIDIuMjc3YTIgMiAwIDAgMS0xLjc4OCAwbC00LjIxMi0yLjEwNmEyIDIgMCAwIDAtMS43ODggMGwtMy42NTkgMS44M0ExIDEgMCAwIDEgMyAxOS4zODFWNi42MThhMSAxIDAgMCAxIC41NTMtLjg5NGw0LjU1My0yLjI3N2EyIDIgMCAwIDEgMS43ODggMHoiIC8+CiAgPHBhdGggZD0iTTE1IDUuNzY0djE1IiAvPgogIDxwYXRoIGQ9Ik05IDMuMjM2djE1IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/map
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Navigation($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [["polygon", { "points": "3 11 22 2 13 21 11 13 3 11" }]];
  Icon($$renderer, spread_props([
    { name: "navigation" },
    $$sanitized_props,
    {
      /**
       * @component @name Navigation
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cG9seWdvbiBwb2ludHM9IjMgMTEgMjIgMiAxMyAyMSAxMSAxMyAzIDExIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/navigation
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Shield_check($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
      }
    ],
    ["path", { "d": "m9 12 2 2 4-4" }]
  ];
  Icon($$renderer, spread_props([
    { name: "shield-check" },
    $$sanitized_props,
    {
      /**
       * @component @name ShieldCheck
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAgMTNjMCA1LTMuNSA3LjUtNy42NiA4Ljk1YTEgMSAwIDAgMS0uNjctLjAxQzcuNSAyMC41IDQgMTggNCAxM1Y2YTEgMSAwIDAgMSAxLTFjMiAwIDQuNS0xLjIgNi4yNC0yLjcyYTEuMTcgMS4xNyAwIDAgMSAxLjUyIDBDMTQuNTEgMy44MSAxNyA1IDE5IDVhMSAxIDAgMCAxIDEgMXoiIC8+CiAgPHBhdGggZD0ibTkgMTIgMiAyIDQtNCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/shield-check
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Sliders_horizontal($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["line", { "x1": "21", "x2": "14", "y1": "4", "y2": "4" }],
    ["line", { "x1": "10", "x2": "3", "y1": "4", "y2": "4" }],
    ["line", { "x1": "21", "x2": "12", "y1": "12", "y2": "12" }],
    ["line", { "x1": "8", "x2": "3", "y1": "12", "y2": "12" }],
    ["line", { "x1": "21", "x2": "16", "y1": "20", "y2": "20" }],
    ["line", { "x1": "12", "x2": "3", "y1": "20", "y2": "20" }],
    ["line", { "x1": "14", "x2": "14", "y1": "2", "y2": "6" }],
    ["line", { "x1": "8", "x2": "8", "y1": "10", "y2": "14" }],
    ["line", { "x1": "16", "x2": "16", "y1": "18", "y2": "22" }]
  ];
  Icon($$renderer, spread_props([
    { name: "sliders-horizontal" },
    $$sanitized_props,
    {
      /**
       * @component @name SlidersHorizontal
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8bGluZSB4MT0iMjEiIHgyPSIxNCIgeTE9IjQiIHkyPSI0IiAvPgogIDxsaW5lIHgxPSIxMCIgeDI9IjMiIHkxPSI0IiB5Mj0iNCIgLz4KICA8bGluZSB4MT0iMjEiIHgyPSIxMiIgeTE9IjEyIiB5Mj0iMTIiIC8+CiAgPGxpbmUgeDE9IjgiIHgyPSIzIiB5MT0iMTIiIHkyPSIxMiIgLz4KICA8bGluZSB4MT0iMjEiIHgyPSIxNiIgeTE9IjIwIiB5Mj0iMjAiIC8+CiAgPGxpbmUgeDE9IjEyIiB4Mj0iMyIgeTE9IjIwIiB5Mj0iMjAiIC8+CiAgPGxpbmUgeDE9IjE0IiB4Mj0iMTQiIHkxPSIyIiB5Mj0iNiIgLz4KICA8bGluZSB4MT0iOCIgeDI9IjgiIHkxPSIxMCIgeTI9IjE0IiAvPgogIDxsaW5lIHgxPSIxNiIgeDI9IjE2IiB5MT0iMTgiIHkyPSIyMiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/sliders-horizontal
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Smartphone($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "rect",
      {
        "width": "14",
        "height": "20",
        "x": "5",
        "y": "2",
        "rx": "2",
        "ry": "2"
      }
    ],
    ["path", { "d": "M12 18h.01" }]
  ];
  Icon($$renderer, spread_props([
    { name: "smartphone" },
    $$sanitized_props,
    {
      /**
       * @component @name Smartphone
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTQiIGhlaWdodD0iMjAiIHg9IjUiIHk9IjIiIHJ4PSIyIiByeT0iMiIgLz4KICA8cGF0aCBkPSJNMTIgMThoLjAxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/smartphone
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Snowflake($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "m10 20-1.25-2.5L6 18" }],
    ["path", { "d": "M10 4 8.75 6.5 6 6" }],
    ["path", { "d": "m14 20 1.25-2.5L18 18" }],
    ["path", { "d": "m14 4 1.25 2.5L18 6" }],
    ["path", { "d": "m17 21-3-6h-4" }],
    ["path", { "d": "m17 3-3 6 1.5 3" }],
    ["path", { "d": "M2 12h6.5L10 9" }],
    ["path", { "d": "m20 10-1.5 2 1.5 2" }],
    ["path", { "d": "M22 12h-6.5L14 15" }],
    ["path", { "d": "m4 10 1.5 2L4 14" }],
    ["path", { "d": "m7 21 3-6-1.5-3" }],
    ["path", { "d": "m7 3 3 6h4" }]
  ];
  Icon($$renderer, spread_props([
    { name: "snowflake" },
    $$sanitized_props,
    {
      /**
       * @component @name Snowflake
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTAgMjAtMS4yNS0yLjVMNiAxOCIgLz4KICA8cGF0aCBkPSJNMTAgNCA4Ljc1IDYuNSA2IDYiIC8+CiAgPHBhdGggZD0ibTE0IDIwIDEuMjUtMi41TDE4IDE4IiAvPgogIDxwYXRoIGQ9Im0xNCA0IDEuMjUgMi41TDE4IDYiIC8+CiAgPHBhdGggZD0ibTE3IDIxLTMtNmgtNCIgLz4KICA8cGF0aCBkPSJtMTcgMy0zIDYgMS41IDMiIC8+CiAgPHBhdGggZD0iTTIgMTJoNi41TDEwIDkiIC8+CiAgPHBhdGggZD0ibTIwIDEwLTEuNSAyIDEuNSAyIiAvPgogIDxwYXRoIGQ9Ik0yMiAxMmgtNi41TDE0IDE1IiAvPgogIDxwYXRoIGQ9Im00IDEwIDEuNSAyTDQgMTQiIC8+CiAgPHBhdGggZD0ibTcgMjEgMy02LTEuNS0zIiAvPgogIDxwYXRoIGQ9Im03IDMgMyA2aDQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/snowflake
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Star($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "star" },
    $$sanitized_props,
    {
      /**
       * @component @name Star
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTEuNTI1IDIuMjk1YS41My41MyAwIDAgMSAuOTUgMGwyLjMxIDQuNjc5YTIuMTIzIDIuMTIzIDAgMCAwIDEuNTk1IDEuMTZsNS4xNjYuNzU2YS41My41MyAwIDAgMSAuMjk0LjkwNGwtMy43MzYgMy42MzhhMi4xMjMgMi4xMjMgMCAwIDAtLjYxMSAxLjg3OGwuODgyIDUuMTRhLjUzLjUzIDAgMCAxLS43NzEuNTZsLTQuNjE4LTIuNDI4YTIuMTIyIDIuMTIyIDAgMCAwLTEuOTczIDBMNi4zOTYgMjEuMDFhLjUzLjUzIDAgMCAxLS43Ny0uNTZsLjg4MS01LjEzOWEyLjEyMiAyLjEyMiAwIDAgMC0uNjExLTEuODc5TDIuMTYgOS43OTVhLjUzLjUzIDAgMCAxIC4yOTQtLjkwNmw1LjE2NS0uNzU1YTIuMTIyIDIuMTIyIDAgMCAwIDEuNTk3LTEuMTZ6IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/star
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Wallet($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"
      }
    ],
    ["path", { "d": "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" }]
  ];
  Icon($$renderer, spread_props([
    { name: "wallet" },
    $$sanitized_props,
    {
      /**
       * @component @name Wallet
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTkgN1Y0YTEgMSAwIDAgMC0xLTFINWEyIDIgMCAwIDAgMCA0aDE1YTEgMSAwIDAgMSAxIDF2NGgtM2EyIDIgMCAwIDAgMCA0aDNhMSAxIDAgMCAwIDEtMXYtMmExIDEgMCAwIDAtMS0xIiAvPgogIDxwYXRoIGQ9Ik0zIDV2MTRhMiAyIDAgMCAwIDIgMmgxNWExIDEgMCAwIDAgMS0xdi00IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/wallet
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Wifi($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "M12 20h.01" }],
    ["path", { "d": "M2 8.82a15 15 0 0 1 20 0" }],
    ["path", { "d": "M5 12.859a10 10 0 0 1 14 0" }],
    ["path", { "d": "M8.5 16.429a5 5 0 0 1 7 0" }]
  ];
  Icon($$renderer, spread_props([
    { name: "wifi" },
    $$sanitized_props,
    {
      /**
       * @component @name Wifi
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgMjBoLjAxIiAvPgogIDxwYXRoIGQ9Ik0yIDguODJhMTUgMTUgMCAwIDEgMjAgMCIgLz4KICA8cGF0aCBkPSJNNSAxMi44NTlhMTAgMTAgMCAwIDEgMTQgMCIgLz4KICA8cGF0aCBkPSJNOC41IDE2LjQyOWE1IDUgMCAwIDEgNyAwIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/wifi
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Wind($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    ["path", { "d": "M12.8 19.6A2 2 0 1 0 14 16H2" }],
    ["path", { "d": "M17.5 8a2.5 2.5 0 1 1 2 4H2" }],
    ["path", { "d": "M9.8 4.4A2 2 0 1 1 11 8H2" }]
  ];
  Icon($$renderer, spread_props([
    { name: "wind" },
    $$sanitized_props,
    {
      /**
       * @component @name Wind
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIuOCAxOS42QTIgMiAwIDEgMCAxNCAxNkgyIiAvPgogIDxwYXRoIGQ9Ik0xNy41IDhhMi41IDIuNSAwIDEgMSAyIDRIMiIgLz4KICA8cGF0aCBkPSJNOS44IDQuNEEyIDIgMCAxIDEgMTEgOEgyIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/wind
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Zap($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.475.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [
    [
      "path",
      {
        "d": "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "zap" },
    $$sanitized_props,
    {
      /**
       * @component @name Zap
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCAxNGExIDEgMCAwIDEtLjc4LTEuNjNsOS45LTEwLjJhLjUuNSAwIDAgMSAuODYuNDZsLTEuOTIgNi4wMkExIDEgMCAwIDAgMTMgMTBoN2ExIDEgMCAwIDEgLjc4IDEuNjNsLTkuOSAxMC4yYS41LjUgMCAwIDEtLjg2LS40NmwxLjkyLTYuMDJBMSAxIDAgMCAwIDExIDE0eiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/zap
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
const PICO_TRUNCADO_LANDMARKS = [
  {
    id: "plaza",
    name: "Plaza San Martín (Centro)",
    shortName: "Plaza San Martín",
    zone: "Av. San Martín y Gdor. Gregores",
    x: 48,
    y: 48
  },
  {
    id: "hospital",
    name: "Hospital Distrital Pico Truncado",
    shortName: "Hospital Distrital",
    zone: "Calle Sarmiento 740",
    x: 34,
    y: 34
  },
  {
    id: "terminal",
    name: "Terminal de Ómnibus",
    shortName: "Terminal",
    zone: "Av. 20 de Noviembre",
    x: 68,
    y: 58
  },
  {
    id: "ypf",
    name: "Base Operativa YPF / Zona Industrial",
    shortName: "Base YPF / Ind.",
    zone: "Acceso Ruta Prov. 12 Norte",
    x: 82,
    y: 22
  },
  {
    id: "400viv",
    name: "Barrio 400 Viviendas",
    shortName: "B° 400 Viv.",
    zone: "Sector Oeste",
    x: 22,
    y: 64
  },
  {
    id: "eolico",
    name: "Parque Eólico Jorge Romanutti",
    shortName: "Parque Eólico",
    zone: "Ruta Prov. 43 Sur",
    x: 56,
    y: 82
  }
];
const VEHICLES = [
  {
    id: "audi-etron-gt",
    name: "Audi e-tron GT",
    brand: "Audi",
    category: "ejecutivo",
    categoryLabel: "Ejecutivo",
    image: "/cars/car-obsidian-apricot.jpg",
    imageBg: "blush",
    distanceMeters: 420,
    etaMinutes: 3,
    priceTrip: 3400,
    pricePerKm: 850,
    driver: {
      name: "Martín Paredes",
      rating: 4.98,
      trips: 1420,
      plate: "AF 482 PT",
      yearsLocal: 8
    },
    tags: ["Climatización", "Baúl amplio", "Wi-Fi a bordo"],
    features: [
      { icon: "climate", title: "Climatización", subtitle: "Bi-zona patagónica" },
      { icon: "speed", title: "Respuesta", subtitle: "Llegada en 3 min" },
      { icon: "wifi", title: "Conectividad", subtitle: "Wi-Fi Starlink" }
    ],
    mapPos: { x: 43, y: 42 },
    isNearest: true,
    seats: 4
  },
  {
    id: "porsche-taycan",
    name: "Porsche Taycan",
    brand: "Porsche",
    category: "electrico",
    categoryLabel: "Lujo Eléctrico",
    image: "/cars/car-silver-dark.jpg",
    imageBg: "dark",
    distanceMeters: 680,
    etaMinutes: 4,
    priceTrip: 4800,
    pricePerKm: 1150,
    driver: {
      name: "Lucía Fernández",
      rating: 5,
      trips: 912,
      plate: "AG 109 SC",
      yearsLocal: 6
    },
    tags: ["Climatización", "Wi-Fi a bordo", "Silencioso"],
    features: [
      { icon: "climate", title: "Climatización", subtitle: "Bi-zona automática" },
      { icon: "speed", title: "Aceleración", subtitle: "4.2s · 0-100 km/h" },
      { icon: "electric", title: "Eléctrico", subtitle: "100% Cero emisiones" }
    ],
    mapPos: { x: 58, y: 40 },
    isElectric: true,
    seats: 4
  },
  {
    id: "lexus-sw4",
    name: "Lexus RX 4x4",
    brand: "Lexus",
    category: "4x4",
    categoryLabel: "4x4 Patagónica",
    image: "/cars/car-bronze-suv.jpg",
    imageBg: "dark",
    distanceMeters: 950,
    etaMinutes: 5,
    priceTrip: 4200,
    pricePerKm: 980,
    driver: {
      name: "Carlos Mansilla",
      rating: 4.96,
      trips: 2180,
      plate: "AE 774 PT",
      yearsLocal: 11
    },
    tags: ["Climatización", "Baúl amplio", "Tracción 4x4", "Apto mascotas"],
    features: [
      { icon: "awd", title: "Tracción 4x4", subtitle: "Apta ripio y ruta 12" },
      { icon: "trunk", title: "Baúl amplio", subtitle: "Ideal equipaje / valijas" },
      { icon: "shield", title: "Seguridad", subtitle: "Monitoreo GPS 24h" }
    ],
    mapPos: { x: 63, y: 55 },
    seats: 5
  },
  {
    id: "corolla-exec",
    name: "Toyota Corolla GR",
    brand: "Toyota",
    category: "urbano",
    categoryLabel: "Urbano Plus",
    image: "/cars/car-obsidian-apricot.jpg",
    imageBg: "blush",
    distanceMeters: 310,
    etaMinutes: 2,
    priceTrip: 2800,
    pricePerKm: 720,
    driver: {
      name: "Sofía Quinteros",
      rating: 4.97,
      trips: 1105,
      plate: "AF 901 PT",
      yearsLocal: 5
    },
    tags: ["Climatización", "Apto mascotas"],
    features: [
      { icon: "climate", title: "Climatización", subtitle: "Calefacción rápida" },
      { icon: "trunk", title: "Baúl amplio", subtitle: "470 litros" },
      { icon: "shield", title: "Chofer local", subtitle: "Verificado municipal" }
    ],
    mapPos: { x: 37, y: 56 },
    seats: 4
  },
  {
    id: "hilux-srx",
    name: "Toyota SW4 Diamond",
    brand: "Toyota",
    category: "4x4",
    categoryLabel: "4x4 Corporativa",
    image: "/cars/car-bronze-suv.jpg",
    imageBg: "dark",
    distanceMeters: 1240,
    etaMinutes: 6,
    priceTrip: 4500,
    pricePerKm: 1050,
    driver: {
      name: "Diego Morales",
      rating: 4.94,
      trips: 1640,
      plate: "AG 332 PT",
      yearsLocal: 9
    },
    tags: ["Climatización", "Baúl amplio", "Tracción 4x4", "Wi-Fi a bordo"],
    features: [
      { icon: "awd", title: "Tracción 4x4", subtitle: "Yacimientos y Ruta 43" },
      { icon: "climate", title: "Climatización", subtitle: "Tri-zona térmica" },
      { icon: "trunk", title: "Gran capacidad", subtitle: "Hasta 6 pasajeros" }
    ],
    mapPos: { x: 74, y: 31 },
    seats: 6
  },
  {
    id: "mercedes-eqe",
    name: "Mercedes EQE 350",
    brand: "Mercedes",
    category: "electrico",
    categoryLabel: "Lujo Eléctrico",
    image: "/cars/car-silver-dark.jpg",
    imageBg: "dark",
    distanceMeters: 860,
    etaMinutes: 4,
    priceTrip: 5200,
    pricePerKm: 1200,
    driver: {
      name: "Fernando Alarcón",
      rating: 4.99,
      trips: 640,
      plate: "AG 510 SC",
      yearsLocal: 7
    },
    tags: ["Climatización", "Wi-Fi a bordo", "Baúl amplio"],
    features: [
      { icon: "electric", title: "Eléctrico", subtitle: "Autonomía 520 km" },
      { icon: "climate", title: "Climatización", subtitle: "Asientos calefaccionados" },
      { icon: "wifi", title: "Ejecutivo", subtitle: "Cargador USB-C y Wi-Fi" }
    ],
    mapPos: { x: 30, y: 40 },
    isElectric: true,
    seats: 4
  }
];
const SAVED_ROUTES = [
  {
    id: "route-terminal",
    title: "3 vehículos cerca",
    subtitle: "Plaza San Martín → Terminal de Ómnibus",
    offersCount: 3,
    originId: "plaza",
    destinationId: "terminal",
    distanceKm: 1.8,
    etaMinutes: 4,
    estimatedPrice: 2900,
    vehicleCategory: "urbano"
  },
  {
    id: "route-ypf",
    title: "5 traslados corporativos",
    subtitle: "Centro → Base YPF / Zona Industrial",
    offersCount: 5,
    originId: "plaza",
    destinationId: "ypf",
    distanceKm: 5.4,
    etaMinutes: 8,
    estimatedPrice: 4500,
    vehicleCategory: "4x4"
  },
  {
    id: "route-hospital",
    title: "4 unidades prioritarias",
    subtitle: "B° 400 Viviendas → Hospital Distrital",
    offersCount: 4,
    originId: "400viv",
    destinationId: "hospital",
    distanceKm: 2.3,
    etaMinutes: 5,
    estimatedPrice: 3100,
    vehicleCategory: "ejecutivo"
  }
];
const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Tarifa fija en horas pico",
    body: "Sin recargo por viento fuerte hoy en todo Pico Truncado.",
    time: "Hace 5 min",
    unread: true
  },
  {
    id: "n2",
    title: "Nueva unidad 4x4 disponible",
    body: "Lexus RX 4x4 incorporada para traslados a Ruta 12 y Yacimientos.",
    time: "Hace 42 min",
    unread: true
  },
  {
    id: "n3",
    title: "Recarga acreditada",
    body: "Se acreditaron $25.000,00 en tu billetera TruncadoGo.",
    time: "Ayer",
    unread: false
  }
];
function formatARS(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(value);
}
function formatARSExact(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}
function PicoTruncadoMap($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      vehicles,
      selectedVehicle,
      landmarks,
      origin,
      destination,
      mode,
      rideStatus = "idle"
    } = $$props;
    const isMini = derived(() => mode === "mini");
    const midX = derived(() => (origin.x + destination.x) / 2);
    const routePath = derived(() => `M ${origin.x} ${origin.y} L ${midX()} ${origin.y} L ${midX()} ${destination.y} L ${destination.x} ${destination.y}`);
    const pillX = derived(() => Math.min(Math.max((origin.x + destination.x) / 2, 18), 82));
    const pillY = derived(() => Math.min(Math.max(Math.min(origin.y, destination.y) - (isMini() ? 4 : 6), 14), 72));
    $$renderer2.push(`<div${attr_class(`relative w-full h-full overflow-hidden select-none bg-[#ECEAE6] ${isMini() ? "rounded-[24px] cursor-pointer group border border-[#E5E0DA]" : "rounded-[30px] border border-[#E5E0DA]"}`)}><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full"><rect x="0" y="0" width="100" height="100" fill="#EAE7E2"></rect><rect x="44" y="44" width="8" height="8" rx="1.5" fill="#DCE4DB"></rect><polygon points="72,6 98,6 98,32 76,34" fill="#E2DDD6"></polygon><polygon points="44,74 72,74 75,96 42,96" fill="#E3DFD9"></polygon><g stroke="#FFFFFF"${attr("stroke-width", isMini() ? "1.35" : "0.85")} stroke-linecap="round"><line x1="0" y1="16" x2="100" y2="16"></line><line x1="0" y1="28" x2="100" y2="28"></line><line x1="0" y1="40" x2="100" y2="40"></line><line x1="0" y1="54" x2="100" y2="54"></line><line x1="0" y1="68" x2="100" y2="68"></line><line x1="0" y1="84" x2="100" y2="84"></line><line x1="14" y1="0" x2="14" y2="100"></line><line x1="28" y1="0" x2="28" y2="100"></line><line x1="42" y1="0" x2="42" y2="100"></line><line x1="56" y1="0" x2="56" y2="100"></line><line x1="70" y1="0" x2="70" y2="100"></line><line x1="84" y1="0" x2="84" y2="100"></line></g><g stroke="#FFFFFF"${attr("stroke-width", isMini() ? "2.8" : "1.9")} stroke-linecap="round"><line x1="0" y1="48" x2="100" y2="48"></line><line x1="48" y1="0" x2="48" y2="100"></line><path d="M 48 48 L 70 60 L 100 66" fill="none"></path><path d="M 60 0 L 76 26 L 94 48 L 100 56" fill="none"></path><path d="M 0 74 L 34 62 L 48 68 L 62 100" fill="none"></path></g>`);
    if (!isMini()) {
      $$renderer2.push(`<!--[0--><g fill="#8D857B" font-size="2.1" font-weight="600" letter-spacing="0.06em" class="uppercase"><text x="5" y="46.2">AV. SAN MARTÍN</text><text x="50" y="18">AV. GDOR. GREGORES</text><text x="76" y="33" transform="rotate(48 76 33)">RUTA PROV. 12</text><text x="7" y="70" transform="rotate(-18 7 70)">RUTA PROV. 43</text><text x="68" y="65">AV. 20 DE NOVIEMBRE</text></g>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--><!---->`);
    {
      $$renderer2.push(`<path${attr("d", routePath())} fill="none" stroke="#D95B26" stroke-opacity="0.18"${attr("stroke-width", isMini() ? "4.2" : "2.6")} stroke-linecap="round" stroke-linejoin="round"></path><path${attr("d", routePath())} fill="none" stroke="#D95B26"${attr("stroke-width", isMini() ? "1.65" : "1.1")} stroke-linecap="round" stroke-linejoin="round"${attr("stroke-dasharray", rideStatus === "searching" ? "2 2" : "none")}></path>`);
    }
    $$renderer2.push(`<!----><line${attr("x1", selectedVehicle.mapPos.x)}${attr("y1", selectedVehicle.mapPos.y)}${attr("x2", origin.x)}${attr("y2", origin.y)} stroke="#111317"${attr("stroke-width", isMini() ? "0.9" : "0.6")} stroke-dasharray="1.5 1.5" stroke-opacity="0.45"></line><circle${attr("cx", origin.x)}${attr("cy", origin.y)}${attr("r", isMini() ? "5" : "3.2")} fill="#D95B26" fill-opacity="0.18"></circle><circle${attr("cx", origin.x)}${attr("cy", origin.y)}${attr("r", isMini() ? "2.1" : "1.35")} fill="#111317" stroke="#FFFFFF"${attr("stroke-width", isMini() ? "0.9" : "0.55")}></circle><circle${attr("cx", destination.x)}${attr("cy", destination.y)}${attr("r", isMini() ? "2.2" : "1.45")} fill="#FFFFFF" stroke="#D95B26"${attr("stroke-width", isMini() ? "1.15" : "0.8")}></circle></svg> `);
    if (isMini()) {
      $$renderer2.push(`<!--[0--><div${attr_style(`left: ${origin.x}%; top: ${origin.y}%;`)} class="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"><div class="w-7 h-7 rounded-full bg-white shadow-md ring-2 ring-[#D95B26]/20 flex items-center justify-center">`);
      Navigation($$renderer2, {
        class: "w-3.5 h-3.5 text-[#D95B26] fill-[#D95B26] -rotate-12"
      });
      $$renderer2.push(`<!----></div></div> <div class="absolute top-3 left-3 bg-white/92 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#111317] shadow-xs flex items-center gap-1.5 border border-[#EAE6E1]"><span class="w-1.5 h-1.5 rounded-full bg-[#D95B26] animate-pulse"></span> Pico Truncado</div> <div class="absolute bottom-3 right-3 bg-[#111317] group-hover:bg-[#D95B26] text-white px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors shadow-sm">Ver mapa →</div>`);
    } else {
      $$renderer2.push(`<!--[-1--><!--[-->`);
      const each_array = ensure_array_like(landmarks);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let lm = each_array[$$index];
        const isOrigin = lm.id === origin.id;
        const isDest = lm.id === destination.id;
        $$renderer2.push(`<button type="button"${attr_style(`left: ${lm.x}%; top: ${lm.y}%;`)}${attr_class(`absolute -translate-x-1/2 -translate-y-[150%] z-10 group flex flex-col items-center transition-transform hover:scale-105 cursor-pointer ${isOrigin || isDest ? "z-20" : ""}`)}><span${attr_class(`px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-sm whitespace-nowrap flex items-center gap-1 transition-all ${isOrigin ? "bg-[#111317] text-white ring-2 ring-white" : isDest ? "bg-white text-[#111317] ring-2 ring-[#D95B26]" : "bg-white/92 text-[#544E48] hover:bg-white hover:text-[#111317] border border-[#E6E0DA]"}`)}>`);
        Map_pin($$renderer2, {
          class: `w-3 h-3 ${isDest ? "text-[#D95B26]" : isOrigin ? "text-[#F08048]" : ""}`
        });
        $$renderer2.push(`<!----> ${escape_html(lm.shortName)}</span></button>`);
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array_1 = ensure_array_like(vehicles);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let v = each_array_1[$$index_1];
        const isSelected = v.id === selectedVehicle.id;
        const leftPos = rideStatus === "en_route" && isSelected ? (v.mapPos.x + origin.x) / 2 : v.mapPos.x;
        const topPos = rideStatus === "en_route" && isSelected ? (v.mapPos.y + origin.y) / 2 : v.mapPos.y;
        $$renderer2.push(`<button type="button"${attr_style(`left: ${leftPos}%; top: ${topPos}%;`)}${attr_class(`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full shadow-md transition-all duration-[1600ms] ease-in-out cursor-pointer ${isSelected ? "bg-[#111317] text-white scale-110 ring-4 ring-[#D95B26]/28" : "bg-white text-[#111317] hover:scale-105 border border-[#E5E0DA]"}`)}><span${attr_class(`w-2 h-2 rounded-full ${isSelected ? "bg-[#F08048] animate-pulse" : "bg-[#D95B26]/70"}`)}></span> <span class="text-[11px] font-bold tabular-nums">${escape_html(v.etaMinutes)}m</span></button>`);
      }
      $$renderer2.push(`<!--]--> <!---->`);
      {
        $$renderer2.push(`<div${attr_style(`left: ${pillX()}%; top: ${pillY()}%;`)} class="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"><div class="bg-[#111317] text-white px-3.5 py-2 rounded-2xl shadow-xl border border-white/10 flex flex-col items-center min-w-[68px]">`);
        Footprints($$renderer2, { class: "w-3.5 h-3.5 mb-0.5 text-[#F08048]" });
        $$renderer2.push(`<!----> <span class="text-xs font-bold tabular-nums leading-none">${escape_html(selectedVehicle.etaMinutes)} min</span></div></div>`);
      }
      $$renderer2.push(`<!---->`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
function VehicleDetailSheet($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      vehicle,
      landmarks,
      origin,
      destination,
      onChangeOrigin,
      onChangeDestination,
      rideStatus,
      estimatedPrice,
      distanceKm
    } = $$props;
    const isApricot = derived(() => vehicle.imageBg === "blush");
    const driverInitials = derived(() => vehicle.driver.name.split(" ").map((n) => n[0]).join(""));
    function handleOriginSelect(event) {
      const target = event.currentTarget;
      const found = landmarks.find((l) => l.id === target.value);
      if (found) onChangeOrigin(found);
    }
    function handleDestinationSelect(event) {
      const target = event.currentTarget;
      const found = landmarks.find((l) => l.id === target.value);
      if (found) onChangeDestination(found);
    }
    $$renderer2.push(`<div class="bg-white rounded-[32px] border border-[#EAE6E1] shadow-[0_14px_42px_rgba(17,19,23,0.06)] overflow-hidden flex flex-col"><div${attr_class(`relative pt-6 px-6 pb-4 transition-colors duration-300 overflow-hidden ${isApricot() ? "bg-[#FAF1EC] text-[#111317]" : "bg-[#111317] text-white"}`)}>`);
    if (!isApricot()) {
      $$renderer2.push(`<!--[0--><div class="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#D95B26]/14 blur-2xl pointer-events-none"></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="flex items-start justify-between gap-3 relative z-10"><div><span${attr_class(`inline-block text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full mb-2 ${isApricot() ? "bg-[#D95B26]/10 text-[#9E3A11]" : "bg-[#F08048]/15 text-[#F49A6A] border border-[#F08048]/20"}`)}>${escape_html(vehicle.categoryLabel)}</span> <h2 class="text-[24px] font-bold tracking-tight leading-tight">${escape_html(vehicle.name)}</h2> <div${attr_class(`flex items-center gap-3.5 mt-1.5 text-xs font-medium ${isApricot() ? "text-[#665C55]" : "text-white/68"}`)}><span class="inline-flex items-center gap-1 tabular-nums">`);
    Navigation($$renderer2, { class: "w-3.5 h-3.5" });
    $$renderer2.push(`<!----> ${escape_html(vehicle.distanceMeters < 1e3 ? `${vehicle.distanceMeters} m` : `${(vehicle.distanceMeters / 1e3).toFixed(1)} km`)}</span> <span class="inline-flex items-center gap-1 tabular-nums">`);
    Footprints($$renderer2, { class: "w-3.5 h-3.5" });
    $$renderer2.push(`<!----> ${escape_html(vehicle.etaMinutes)} min</span> <span class="inline-flex items-center gap-1 tabular-nums">`);
    Star($$renderer2, { class: "w-3.5 h-3.5 fill-[#F08048] text-[#F08048]" });
    $$renderer2.push(`<!----> ${escape_html(vehicle.driver.rating.toFixed(2))}</span></div></div> <div${attr_class(`px-2.5 py-1 rounded-xl text-[11px] font-semibold tracking-wide ${isApricot() ? "bg-white text-[#111317] shadow-xs border border-[#EFE3DB]" : "bg-white/[0.08] text-white/90 border border-white/[0.08]"}`)}>${escape_html(vehicle.driver.plate)}</div></div> <!---->`);
    {
      $$renderer2.push(`<div class="relative -mx-2 mt-2 mb-1 flex items-center justify-center overflow-hidden"><img${attr("src", vehicle.image)}${attr("alt", vehicle.name)} style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%);" class="w-full max-h-[176px] object-contain scale-110 select-none"/></div>`);
    }
    $$renderer2.push(`<!----></div> <div class="p-6 flex-1 flex flex-col gap-5 bg-white"><div class="bg-[#FAF8F6] rounded-[22px] p-3.5 border border-[#EFEAE4] relative"><div class="flex items-center gap-3"><div class="flex flex-col items-center gap-1 py-1"><span class="w-2.5 h-2.5 rounded-full bg-[#111317]"></span> <span class="w-0.5 h-6 bg-gradient-to-b from-[#111317]/30 to-[#D95B26]/65 rounded-full"></span> <span class="w-2.5 h-2.5 rounded-full border-2 border-[#D95B26] bg-white"></span></div> <div class="flex-1 min-w-0 space-y-2.5"><div><label for="origin-select" class="block text-[10px] font-semibold uppercase tracking-wider text-[#8C837A]">Punto de partida</label> `);
    $$renderer2.select(
      {
        id: "origin-select",
        value: origin.id,
        disabled: rideStatus !== "idle",
        onchange: handleOriginSelect,
        class: "w-full bg-transparent text-[13px] font-semibold text-[#111317] focus:outline-none cursor-pointer disabled:opacity-70 truncate"
      },
      ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(landmarks);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let l = each_array[$$index];
          $$renderer3.option({ value: l.id }, ($$renderer4) => {
            $$renderer4.push(`${escape_html(l.name)}`);
          });
        }
        $$renderer3.push(`<!--]-->`);
      }
    );
    $$renderer2.push(`</div> <div class="h-px bg-[#EAE4DD]"></div> <div><label for="destination-select" class="block text-[10px] font-semibold uppercase tracking-wider text-[#8C837A]">Destino en Pico Truncado</label> `);
    $$renderer2.select(
      {
        id: "destination-select",
        value: destination.id,
        disabled: rideStatus !== "idle",
        onchange: handleDestinationSelect,
        class: "w-full bg-transparent text-[13px] font-semibold text-[#111317] focus:outline-none cursor-pointer disabled:opacity-70 truncate"
      },
      ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(landmarks);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let l = each_array_1[$$index_1];
          $$renderer3.option({ value: l.id }, ($$renderer4) => {
            $$renderer4.push(`${escape_html(l.name)}`);
          });
        }
        $$renderer3.push(`<!--]-->`);
      }
    );
    $$renderer2.push(`</div></div> <button type="button"${attr("disabled", rideStatus !== "idle", true)} title="Invertir origen y destino" class="w-8 h-8 rounded-full bg-white border border-[#E8E2DC] flex items-center justify-center text-[#111317] hover:bg-[#D95B26] hover:border-[#D95B26] hover:text-white transition-colors shrink-0 disabled:opacity-40 cursor-pointer">`);
    Arrow_up_down($$renderer2, { class: "w-3.5 h-3.5" });
    $$renderer2.push(`<!----></button></div></div> <div><div class="flex items-center justify-between mb-2.5"><h3 class="text-[14px] font-bold text-[#111317]">Características</h3> <span class="text-[11px] font-medium text-[#867E76] tabular-nums">${escape_html(distanceKm.toFixed(1))} km estimados</span></div> <div class="grid grid-cols-3 gap-2.5"><!--[-->`);
    const each_array_2 = ensure_array_like(vehicle.features);
    for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
      let feat = each_array_2[idx];
      $$renderer2.push(`<div class="group rounded-[18px] border border-[#ECE7E1] bg-white p-3 hover:border-[#F2C3A7] hover:bg-[#FFFCFA] transition-all flex flex-col justify-between min-h-[96px]"><div class="w-8 h-8 rounded-xl bg-[#FDF3ED] flex items-center justify-center mb-2.5 group-hover:bg-[#FAE4D7] transition-colors">`);
      if (feat.icon === "climate") {
        $$renderer2.push("<!--[0-->");
        Snowflake($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      } else if (feat.icon === "speed") {
        $$renderer2.push("<!--[1-->");
        Gauge($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      } else if (feat.icon === "electric") {
        $$renderer2.push("<!--[2-->");
        Zap($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      } else if (feat.icon === "trunk") {
        $$renderer2.push("<!--[3-->");
        Briefcase($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      } else if (feat.icon === "awd") {
        $$renderer2.push("<!--[4-->");
        Compass($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      } else if (feat.icon === "wifi") {
        $$renderer2.push("<!--[5-->");
        Wifi($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      } else {
        $$renderer2.push("<!--[-1-->");
        Shield_check($$renderer2, { class: "w-4 h-4 text-[#C04A19]" });
      }
      $$renderer2.push(`<!--]--></div> <div><p class="text-[12px] font-bold text-[#111317] leading-snug">${escape_html(feat.title)}</p> <p class="text-[10.5px] text-[#837B73] leading-tight mt-0.5">${escape_html(feat.subtitle)}</p></div></div>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="flex items-center justify-between px-3.5 py-2.5 rounded-[18px] bg-[#FAF8F6] border border-[#EFEAE4]"><div class="flex items-center gap-3"><div class="w-9 h-9 rounded-full bg-[#111317] text-white flex items-center justify-center text-xs font-bold tracking-tight ring-2 ring-[#D95B26]/20">${escape_html(driverInitials())}</div> <div><p class="text-[13px] font-bold text-[#111317] leading-tight">${escape_html(vehicle.driver.name)}</p> <p class="text-[11px] text-[#837B73]">Chofer verificado · ${escape_html(vehicle.driver.trips)} viajes locales</p></div></div> <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E3A11] bg-[#FDF3ED] border border-[#F4C5AA]/60 px-2.5 py-1 rounded-full">`);
    Shield_check($$renderer2, { class: "w-3.5 h-3.5 text-[#D95B26]" });
    $$renderer2.push(`<!----> Activo</span></div> `);
    {
      $$renderer2.push(`<!--[0--><div class="mt-auto pt-3 flex items-center justify-between gap-4 border-t border-[#F0ECE7]"><div><p class="text-[11px] font-semibold uppercase tracking-wider text-[#8C837A]">Tarifa estimada</p> <div class="flex items-baseline gap-1"><span class="text-[26px] font-extrabold tracking-tight text-[#111317] tabular-nums">${escape_html(formatARS(estimatedPrice))}</span> <span class="text-xs font-medium text-[#867E76]">/ viaje</span></div></div> <button type="button" class="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#DF622C] to-[#C04A19] text-white text-[14px] font-semibold shadow-[0_10px_24px_rgba(217,91,38,0.28)] hover:from-[#D95B26] hover:to-[#AD4013] hover:scale-[1.02] active:scale-[0.97] transition-all cursor-pointer">Pedir Ahora</button></div>`);
    }
    $$renderer2.push(`<!--]--></div></div>`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let activeTab = "inicio";
    let selectedVehicle = VEHICLES[1];
    let origin = PICO_TRUNCADO_LANDMARKS[0];
    let destination = PICO_TRUNCADO_LANDMARKS[2];
    let rideStatus = "idle";
    let balance = 48650;
    let notifications = [...INITIAL_NOTIFICATIONS];
    const nearestVehicle = VEHICLES[0];
    const unreadCount = derived(() => notifications.filter((n) => n.unread).length);
    const routeMetrics = derived(() => {
      const dx = destination.x - origin.x;
      const dy = destination.y - origin.y;
      const euclidean = Math.sqrt(dx * dx + dy * dy);
      const km = Math.max(1.1, Number((euclidean * 0.11).toFixed(1)));
      const price = Math.round((selectedVehicle.priceTrip * 0.68 + km * selectedVehicle.pricePerKm * 0.45) / 100) * 100;
      return { distanceKm: km, estimatedPrice: Math.max(price, 2400) };
    });
    const navItems = [
      { id: "inicio", label: "Inicio" },
      { id: "flota", label: "Explorar" },
      { id: "mapa", label: "Mapa" },
      { id: "billetera", label: "Billetera" }
    ];
    $$renderer2.push(`<div class="min-h-screen bg-[#F6F5F3] text-[#111317] pb-16"><header class="sticky top-0 z-40 bg-[#F6F5F3]/88 backdrop-blur-xl border-b border-[#E8E3DC]/90"><div class="max-w-[1280px] mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4"><div class="flex items-center gap-3"><button type="button" class="flex items-center gap-2.5 cursor-pointer group"><div class="w-10 h-10 rounded-[14px] bg-[#111317] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(17,19,23,0.18)] ring-1 ring-[#D95B26]/25 group-hover:scale-105 transition-transform relative overflow-hidden"><span class="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-[#D95B26]/35 blur-xs"></span> `);
    Navigation($$renderer2, {
      class: "w-4 h-4 text-[#F08048] fill-[#F08048] -rotate-12 relative z-10"
    });
    $$renderer2.push(`<!----></div> <div class="text-left"><span class="block text-[16px] font-extrabold tracking-tight text-[#111317] leading-none">Truncado<span class="text-[#D95B26]">Go</span></span> <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#837B73] mt-1"><span class="w-1.5 h-1.5 rounded-full bg-[#D95B26]"></span> Pico Truncado · SC</span></div></button></div> <nav class="hidden md:flex items-center bg-white p-1.5 rounded-full border border-[#EAE6E1] shadow-[0_4px_16px_rgba(17,19,23,0.04)]"><!--[-->`);
    const each_array = ensure_array_like(navItems);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      const active = activeTab === item.id;
      $$renderer2.push(`<button type="button"${attr_class(`relative px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${active ? "bg-[#111317] text-white shadow-xs" : "text-[#5C554F] hover:text-[#111317]"}`)}><span class="relative z-10 flex items-center gap-2"><span${attr_class(clsx(active ? "text-[#F08048]" : ""))}>`);
      if (item.id === "inicio") {
        $$renderer2.push("<!--[0-->");
        Layout_grid($$renderer2, { class: "w-4 h-4" });
      } else if (item.id === "flota") {
        $$renderer2.push("<!--[1-->");
        Sliders_horizontal($$renderer2, { class: "w-4 h-4" });
      } else if (item.id === "mapa") {
        $$renderer2.push("<!--[2-->");
        Map($$renderer2, { class: "w-4 h-4" });
      } else {
        $$renderer2.push("<!--[-1-->");
        Wallet($$renderer2, { class: "w-4 h-4" });
      }
      $$renderer2.push(`<!--]--></span> ${escape_html(item.label)}</span></button>`);
    }
    $$renderer2.push(`<!--]--></nav> <div class="flex items-center gap-2 relative"><button type="button" class="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EAE6E1] text-[12.5px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors shadow-2xs cursor-pointer">`);
    Info($$renderer2, { class: "w-3.5 h-3.5 text-[#D95B26]" });
    $$renderer2.push(`<!----> Información</button> <button type="button" class="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EAE6E1] text-[12.5px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors shadow-2xs cursor-pointer">`);
    Bell($$renderer2, { class: "w-3.5 h-3.5" });
    $$renderer2.push(`<!----> <span class="hidden sm:inline">Notificaciones</span> `);
    if (unreadCount() > 0) {
      $$renderer2.push(`<!--[0--><span class="w-2 h-2 rounded-full bg-[#D95B26] ring-2 ring-white"></span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></button> <button type="button"${attr("title", "Ver en marco móvil")}${attr_class(`hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${"bg-white text-[#5C554F] border-[#EAE6E1] hover:text-[#111317] hover:border-[#F2C3A7]"}`)}>`);
    {
      $$renderer2.push("<!--[-1-->");
      Smartphone($$renderer2, { class: "w-3.5 h-3.5" });
      $$renderer2.push(`<!----> Vista Móvil`);
    }
    $$renderer2.push(`<!--]--></button> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div> <div class="flex md:hidden items-center justify-around px-3 py-2 bg-white border-t border-[#EAE6E1]"><!--[-->`);
    const each_array_2 = ensure_array_like(navItems);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let item = each_array_2[$$index_2];
      const active = activeTab === item.id;
      $$renderer2.push(`<button type="button"${attr_class(`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${active ? "bg-[#111317] text-white" : "text-[#5C554F]"}`)}><span${attr_class(clsx(active ? "text-[#F08048]" : ""))}>`);
      if (item.id === "inicio") {
        $$renderer2.push("<!--[0-->");
        Layout_grid($$renderer2, { class: "w-4 h-4" });
      } else if (item.id === "flota") {
        $$renderer2.push("<!--[1-->");
        Sliders_horizontal($$renderer2, { class: "w-4 h-4" });
      } else if (item.id === "mapa") {
        $$renderer2.push("<!--[2-->");
        Map($$renderer2, { class: "w-4 h-4" });
      } else {
        $$renderer2.push("<!--[-1-->");
        Wallet($$renderer2, { class: "w-4 h-4" });
      }
      $$renderer2.push(`<!--]--></span> ${escape_html(item.label)}</button>`);
    }
    $$renderer2.push(`<!--]--></div></header> <main${attr_class(`mx-auto px-4 sm:px-6 pt-6 transition-all duration-300 ${"max-w-[1280px]"}`)}><div class="flex flex-wrap items-center justify-between gap-3 mb-6"><div><h1 class="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#111317] leading-tight">`);
    {
      $$renderer2.push(`<!--[0-->Tu traslado en Pico Truncado`);
    }
    $$renderer2.push(`<!--]--></h1> <p class="text-[13px] text-[#837B73] mt-0.5">`);
    {
      $$renderer2.push(`<!--[0-->Aplicación oficial de movilidad urbana y corporativa · Sin demoras ni intermediarios.`);
    }
    $$renderer2.push(`<!--]--></p></div> <div class="flex items-center gap-2"><span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE6E1] text-[12px] font-semibold text-[#111317]">`);
    Wind($$renderer2, { class: "w-3.5 h-3.5 text-[#837B73]" });
    $$renderer2.push(`<!----> 12°C · Viento moderado</span> <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE6E1] text-[12px] font-semibold text-[#111317] tabular-nums"><span class="w-2 h-2 rounded-full bg-[#D95B26] animate-pulse"></span> ${escape_html(VEHICLES.length)} autos activos</span></div></div> `);
    {
      $$renderer2.push(`<!--[0--><div${attr_class(`grid gap-6 items-start ${"grid-cols-1 lg:grid-cols-12"}`)}><div${attr_class(`${"lg:col-span-7"} bg-white rounded-[36px] border border-[#EAE6E1] shadow-[0_14px_42px_rgba(17,19,23,0.05)] p-5 sm:p-6 space-y-4`)}><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2"><button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F6] border border-[#EFEAE4] text-[12px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors cursor-pointer">`);
      Info($$renderer2, { class: "w-3.5 h-3.5 text-[#D95B26]" });
      $$renderer2.push(`<!----> Tarifas fijas</button> <button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F6] border border-[#EFEAE4] text-[12px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors cursor-pointer">`);
      Sliders_horizontal($$renderer2, { class: "w-3.5 h-3.5 text-[#111317]" });
      $$renderer2.push(`<!----> Filtros (${escape_html(VEHICLES.length)})</button></div> <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9A8F85]">Centro · Pico Truncado</span></div>  <div${attr_class(`rounded-[28px] bg-[#FAF1EC] p-5 sm:p-6 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 border ${selectedVehicle.id === nearestVehicle.id ? "border-[#D95B26]/40 ring-2 ring-[#D95B26]/12" : "border-[#F2E2D8] hover:border-[#EABBA0]"}`)}><div class="flex items-center justify-between"><span class="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#9E3A11]">VEHÍCULO MÁS CERCANO</span> <span class="inline-flex items-center gap-1 text-[11px] font-bold text-[#111317] bg-white/90 px-2.5 py-1 rounded-full shadow-2xs">`);
      Star($$renderer2, { class: "w-3 h-3 fill-[#D95B26] text-[#D95B26]" });
      $$renderer2.push(`<!----> ${escape_html(nearestVehicle.driver.rating.toFixed(2))}</span></div> <div class="my-1 flex items-center justify-center overflow-hidden"><img${attr("src", nearestVehicle.image)}${attr("alt", nearestVehicle.name)} style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 46%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 46%, transparent 94%);" class="w-full max-h-[190px] object-contain scale-115 select-none"/></div> <div class="flex items-end justify-between gap-3 pt-1"><div><h2 class="text-[20px] sm:text-[22px] font-extrabold tracking-tight text-[#111317]">${escape_html(nearestVehicle.name)}</h2> <div class="flex items-center gap-3 mt-1 text-[12px] font-semibold text-[#7A6A60] tabular-nums"><span class="inline-flex items-center gap-1">`);
      Navigation($$renderer2, { class: "w-3.5 h-3.5 text-[#C04A19]" });
      $$renderer2.push(`<!----> ${escape_html(nearestVehicle.distanceMeters)} m</span> <span class="inline-flex items-center gap-1">`);
      Footprints($$renderer2, { class: "w-3.5 h-3.5" });
      $$renderer2.push(`<!----> ${escape_html(nearestVehicle.etaMinutes)} min</span> `);
      Snowflake($$renderer2, { class: "w-3.5 h-3.5" });
      $$renderer2.push(`<!----> `);
      Zap($$renderer2, { class: "w-3.5 h-3.5 text-[#D95B26]" });
      $$renderer2.push(`<!----></div></div> <div class="text-right"><span class="text-[16px] sm:text-[18px] font-extrabold text-[#111317] tabular-nums">${escape_html(formatARS(nearestVehicle.priceTrip))}</span> <span class="block text-[11px] font-medium text-[#8F7668]">/ viaje base</span></div></div></div> <div class="flex items-center gap-2 overflow-x-auto pb-1"><!--[-->`);
      const each_array_3 = ensure_array_like(VEHICLES.slice(0, 4));
      for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
        let v = each_array_3[$$index_3];
        const active = selectedVehicle.id === v.id;
        $$renderer2.push(`<button type="button"${attr_class(`shrink-0 px-3.5 py-2 rounded-2xl text-[12px] font-bold transition-all cursor-pointer border flex items-center gap-2 ${active ? "bg-[#FDF3ED] border-[#F0B998] text-[#111317]" : "bg-[#FAF8F6] border-[#EFEAE4] text-[#5C554F] hover:border-[#DFD6CE]"}`)}><span${attr_class(`w-1.5 h-1.5 rounded-full ${active ? "bg-[#D95B26]" : "bg-[#C7BEB5]"}`)}></span> <span>${escape_html(v.name)}</span> <span class="text-[10.5px] opacity-70 tabular-nums">${escape_html(v.etaMinutes)}m</span></button>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div class="h-[175px]">`);
      PicoTruncadoMap($$renderer2, {
        vehicles: VEHICLES,
        selectedVehicle,
        landmarks: PICO_TRUNCADO_LANDMARKS,
        origin,
        destination,
        mode: "mini",
        rideStatus
      });
      $$renderer2.push(`<!----></div> <button type="button" class="h-[175px] rounded-[24px] bg-[#F5EFEA] hover:bg-[#EFE6DF] hover:-translate-y-0.5 transition-all p-5 flex flex-col items-center justify-center text-center cursor-pointer border border-[#EAE0D7]"><div class="w-12 h-12 rounded-full bg-[#111317] text-white flex items-center justify-center text-sm font-extrabold mb-2.5 shadow-sm ring-2 ring-[#D95B26]/25">VS</div> <p class="text-[13px] font-semibold text-[#5E564E]">Valentín Sosa</p> <p class="text-[22px] font-extrabold tracking-tight text-[#111317] mt-1 tabular-nums">${escape_html(formatARSExact(balance))}</p> <span class="text-[11px] font-semibold text-[#C04A19] mt-1">Billetera TruncadoGo →</span></button></div> <div class="rounded-[28px] bg-[#111317] text-white p-5 sm:p-6 border border-white/[0.06] relative overflow-hidden"><div class="absolute -right-12 -bottom-12 w-44 h-44 rounded-full bg-[#D95B26]/12 blur-2xl pointer-events-none"></div> <div class="flex items-center justify-between mb-3 relative z-10"><span class="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F08048]">RUTAS FRECUENTES · PICO TRUNCADO</span> <button type="button" class="text-white/50 hover:text-white transition-colors cursor-pointer" title="Ver todas las opciones">`);
      Ellipsis($$renderer2, { class: "w-4 h-4" });
      $$renderer2.push(`<!----></button></div> <div class="divide-y divide-white/[0.08] relative z-10"><!--[-->`);
      const each_array_4 = ensure_array_like(SAVED_ROUTES);
      for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
        let offer = each_array_4[$$index_4];
        $$renderer2.push(`<button type="button" class="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left group cursor-pointer"><div class="min-w-0"><p class="text-[16px] font-bold text-white group-hover:text-[#F5A173] transition-colors">${escape_html(offer.title)}</p> <p class="text-[12px] text-white/60 truncate mt-0.5">${escape_html(offer.subtitle)}</p> <div class="flex items-center gap-3 mt-1.5 text-[11px] font-medium text-white/45 tabular-nums"><span class="inline-flex items-center gap-1">`);
        Clock($$renderer2, { class: "w-3 h-3 text-[#F08048]" });
        $$renderer2.push(`<!----> &lt; ${escape_html(offer.etaMinutes)} min</span> <span>· ${escape_html(offer.distanceKm)} km</span> <span class="text-white/85 font-semibold">~${escape_html(formatARS(offer.estimatedPrice))}</span></div></div> <span class="w-9 h-9 rounded-full bg-white/[0.09] group-hover:bg-[#D95B26] group-hover:text-white flex items-center justify-center shrink-0 transition-all">`);
        Arrow_right($$renderer2, { class: "w-4 h-4" });
        $$renderer2.push(`<!----></span></button>`);
      }
      $$renderer2.push(`<!--]--></div></div></div> <div${attr_class(clsx("lg:col-span-5 lg:sticky lg:top-[96px]"))}>`);
      VehicleDetailSheet($$renderer2, {
        vehicle: selectedVehicle,
        landmarks: PICO_TRUNCADO_LANDMARKS,
        origin,
        destination,
        onChangeOrigin: (lm) => origin = lm,
        onChangeDestination: (lm) => destination = lm,
        rideStatus,
        estimatedPrice: routeMetrics().estimatedPrice,
        distanceKm: routeMetrics().distanceKm
      });
      $$renderer2.push(`<!----></div></div>`);
    }
    $$renderer2.push(`<!--]--></main> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
export {
  _page as default
};

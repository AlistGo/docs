import { defineUserConfig } from "vuepress";
import { viteBundler } from '@vuepress/bundler-vite'
import { getDirname, path } from "@vuepress/utils";
import theme from "./theme.js";

const __dirname = getDirname(import.meta.url);

export default defineUserConfig({
  theme,
  base: "/",
  head: [
    [
      "script",
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=G-9QM0DWGFXG",
      },
    ],
    [
      "script",
      {},
      `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-9QM0DWGFXG');`,
    ],
    [
      "link",
      {
        type: "text/css",
        rel: "stylesheet",
        href: "https://npm.elemecdn.com/font6pro@6.4.0/css/fontawesome.min.css",
        media: "all"
      }
    ],
    [
      "link",
      {
        href: "https://npm.elemecdn.com/font6pro@6.4.0/css/all.min.css",
        rel: "stylesheet"
      }
    ],
    [
      "script",
      {},
      `var _hmt = _hmt || [];
      (function() {
        var hm = document.createElement("script");
        hm.src = "https://hm.baidu.com/hm.js?d5fb1cfe9d7593407463111c8fd17ca3";
        var s = document.getElementsByTagName("script")[0]; 
        s.parentNode.insertBefore(hm, s);
      })();`,
    ],
  ],

  locales: {
    "/": {
      lang: "en-US",
      title: "AList Docs",
      description: "Documentation for alist v3",
    },
    "/zh/": {
      lang: "zh-CN",
      title: "AList文档",
      description: "AList v3的文档",
    },
  },
  markdown: {
    headers: {
      level: [2, 3, 4, 5, 6]
    }
  },
  plugins: [

  ],
  bundler: viteBundler({
    viteOptions: {
      ssr: {
        noExternal: ["naive-ui", "vueuc"],
      },
    },
  }),
  alias: {
    "@theme-hope/components/NormalPage": path.resolve(
      __dirname,
      "./components/NormalPage.vue"
    ),
    "@theme-hope/components/HomePage": path.resolve(
      __dirname,
      "./components/HomePage.vue"
    ),
    "@theme-hope/modules/sidebar/components/Sidebar": path.resolve(
      __dirname,
      "./components/Sidebar.vue"
    ),
    "@Onedrive/Request": path.resolve(
      __dirname,
      "./components/onedrive/Request.vue"
    ),
    "@Onedrive/Callback": path.resolve(
      __dirname,
      "./components/onedrive/Callback.vue"
    ),
    "@Onedrive/WebDav": path.resolve(
      __dirname,
      "./components/onedrive/WebDav.vue"
    ),
    "@Baidu/Callback": path.resolve(
      __dirname,
      "./components/baidu/Callback.vue"
    ),
    "@Yandex/Callback": path.resolve(
      __dirname,
      "./components/yandex/Callback.vue"
    ),
    "@Google/Request": path.resolve(
      __dirname,
      "./components/google/Request.vue"
    ),
    "@Google/Callback": path.resolve(
      __dirname,
      "./components/google/Callback.vue"
    ),
    "@Google/Album": path.resolve(__dirname, "./components/google/Album.vue"),
    "@Aliyundrive/Request": path.resolve(
      __dirname,
      "./components/aliyundrive/Request.vue"
    ),
    "@Aliyundrive/Callback": path.resolve(
      __dirname,
      "./components/aliyundrive/Callback.vue"
    ),
    "@123Pan/Callback": path.resolve(
      __dirname,
      "./components/123pan/Callback.vue"
    ),
    "@123Pan/Request": path.resolve(
      __dirname,
      "./components/123pan/Request.vue"
    ),
    "@Wopan/Token": path.resolve(__dirname, "./components/wopan/Token.vue"),
    "@Pricing": path.resolve(__dirname, "./components/Pricing.vue"),
    "@Desktop": path.resolve(__dirname, "./components/Desktop.vue"),
    "@DownloadLink": path.resolve(__dirname, "./components/DownloadLink.vue"),
    "@VersionProvider": path.resolve(__dirname, "./components/VersionProvider.vue"),
    "@Changelog": path.resolve(__dirname, "./components/changelog/index.vue"),
    "@Api": path.resolve(__dirname, "./components/api/index.ts"),
    "@Dropbox/Request": path.resolve(
      __dirname,
      "./components/dropbox/Request.vue"
    ),
    "@Dropbox/Callback": path.resolve(
      __dirname,
      "./components/dropbox/Callback.vue"
    ),
    "@115/Token": path.resolve(__dirname, "./components/115/Token.vue"),
  },
});

<script setup lang="ts">
import { usePageData } from "@vuepress/client"
import { computed, onBeforeUnmount, onMounted, ref } from "vue"

interface HomeAdItem {
  id: string
  statName: string
  image: string
  url: string
  alt: string
}

const pageData = usePageData()
const isChinese = computed(() => pageData.value.path.startsWith("/zh/"))

const ads = computed<HomeAdItem[]>(() => [
  {
    id: "alist-tv",
    statName: "alist-tv",
    image: "/img/ss/alisttv-top.webp",
    url: "https://gx.alistgo.com",
    alt: isChinese.value ? "AlistTV - 你的片库，大屏开映" : "AlistTV - Cinema Poster Wall for Apple TV & Android TV",
  },
  {
    id: "123pan",
    statName: "alist-123pan",
    image: isChinese.value ? "/img/ss/123-top-zn.png" : "/img/ss/123-top-en.png",
    url: "https://yun.123pan.cn/member?tabKey=1&productKey=vip&source_page=vip_button",
    alt: isChinese.value ? "123云盘" : "123Pan",
  },
])

const AUTOPLAY_INTERVAL_MS = 5000
const currentIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const stopAutoPlay = () => {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

const startAutoPlay = () => {
  stopAutoPlay()
  if (ads.value.length <= 1) return
  timer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % ads.value.length
  }, AUTOPLAY_INTERVAL_MS)
}

const goTo = (index: number) => {
  const total = ads.value.length
  if (total === 0) return
  currentIndex.value = ((index % total) + total) % total
  startAutoPlay()
}

const prev = () => goTo(currentIndex.value - 1)
const next = () => goTo(currentIndex.value + 1)

onMounted(() => {
  startAutoPlay()
})

onBeforeUnmount(() => {
  stopAutoPlay()
})

const handleAdClick = async (statName: string) => {
  try {
    await fetch("https://api.hutool.cn/blade-adv/stats", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      keepalive: true,
      body: JSON.stringify({
        name: statName,
      }),
    })
  } catch (error) {
    console.error("广告统计请求失败:", error)
  }
}
</script>

<template>
  <div class="ads-container">
    <div
      class="ads-carousel"
      @mouseenter="stopAutoPlay"
      @mouseleave="startAutoPlay"
    >
      <div
        class="ads-track"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div v-for="ad in ads" :key="ad.id" class="ads-slide">
          <a
            :href="ad.url"
            target="_blank"
            rel="noopener"
            @click="handleAdClick(ad.statName)"
          >
            <img :src="ad.image" :alt="ad.alt" />
          </a>
        </div>
      </div>

      <template v-if="ads.length > 1">
        <button
          type="button"
          class="ads-nav ads-prev"
          :aria-label="isChinese ? '上一张广告' : 'Previous banner'"
          @click.stop="prev"
        >
          ‹
        </button>
        <button
          type="button"
          class="ads-nav ads-next"
          :aria-label="isChinese ? '下一张广告' : 'Next banner'"
          @click.stop="next"
        >
          ›
        </button>

        <div class="ads-dots">
          <button
            v-for="(ad, index) in ads"
            :key="ad.id"
            type="button"
            class="ads-dot"
            :class="{ active: index === currentIndex }"
            :aria-label="ad.alt"
            @click.stop="goTo(index)"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.ads-container {
  display: flex;
  justify-content: center;
  padding: 10px 12px 0;
}

.ads-carousel {
  position: relative;
  width: 100%;
  max-width: 970px;
  overflow: hidden;
  border-radius: 10px;
  line-height: 0;

  &:hover .ads-nav {
    opacity: 1;
  }
}

.ads-track {
  display: flex;
  width: 100%;
  transition: transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1);
  will-change: transform;
}

.ads-slide {
  flex: 0 0 100%;
  width: 100%;

  a {
    display: block;
    width: 100%;
    text-decoration: none;
    color: inherit;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 970 / 120;
    object-fit: cover;
  }
}

.ads-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.38);
  color: #fff;
  font-size: 18px;
  line-height: 26px;
  text-align: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s ease, background-color 0.2s ease;
  padding: 0;
  z-index: 2;

  &:hover {
    background: rgba(0, 0, 0, 0.62);
  }
}

.ads-prev {
  left: 8px;
}

.ads-next {
  right: 8px;
}

.ads-dots {
  position: absolute;
  left: 50%;
  bottom: 6px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.28);
  z-index: 2;
}

.ads-dot {
  width: 7px;
  height: 7px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.48);
  cursor: pointer;
  transition: width 0.25s ease, background-color 0.25s ease;

  &.active {
    width: 18px;
    background: #ffffff;
  }
}

@media (max-width: 719px) {
  .ads-nav {
    display: none;
  }

  .ads-dots {
    bottom: 4px;
    padding: 2px 6px;
  }

  .ads-dot {
    width: 5px;
    height: 5px;

    &.active {
      width: 14px;
    }
  }
}
</style>

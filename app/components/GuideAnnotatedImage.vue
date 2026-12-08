<template>
  <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 overflow-hidden shadow-sm">
    <!-- 상단 캡션 바 -->
    <div class="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0">
        <UIcon name="i-heroicons-photo" class="w-4 h-4 text-brand-blue shrink-0" />
        <span class="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 truncate">
          {{ title }}
        </span>
      </div>
      <UButton
        icon="i-heroicons-arrows-pointing-out"
        color="neutral"
        variant="outline"
        size="xs"
        label="크게 보기"
        class="cursor-pointer font-bold shrink-0"
        @click="openModal"
      />
    </div>

    <!-- 스크린샷 + 번호 핀 오버레이 영역 -->
    <div
      class="relative w-full bg-slate-100 dark:bg-slate-950 select-none cursor-pointer group"
      @click="openModal"
    >
      <img
        :src="src"
        :alt="alt"
        class="w-full h-auto block"
        loading="lazy"
      />

      <!-- 각 주석 박스 및 번호 핀 -->
      <div
        v-for="item in annotations"
        :key="item.step"
        class="absolute rounded-md transition-all duration-200 cursor-pointer"
        :class="activeStep === item.step
          ? 'border-2 border-red-600 bg-red-500/15 shadow-md z-20'
          : 'border-2 border-red-500/85 bg-red-500/5 hover:bg-red-500/15 z-10'"
        :style="{
          left: `${item.x}%`,
          top: `${item.y}%`,
          width: `${item.w}%`,
          height: `${item.h}%`
        }"
        @mouseenter="setActiveStep(item.step)"
        @click.stop="selectStep(item.step)"
      >
        <span
          class="absolute -top-3 -left-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white shadow-md transition-transform duration-200"
          :class="activeStep === item.step
            ? 'bg-red-600 scale-125 ring-4 ring-red-300/70'
            : 'bg-red-500'"
        >
          {{ item.step }}
        </span>
      </div>

      <!-- 우측 하단 클릭 안내 뱃지 -->
      <div class="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-bold flex items-center gap-1 opacity-85 group-hover:opacity-100 transition-opacity pointer-events-none">
        <UIcon name="i-heroicons-magnifying-glass-plus" class="w-3.5 h-3.5" />
        <span>클릭하면 크게 확대됩니다</span>
      </div>
    </div>

    <!-- 번호별 주석 리스트 -->
    <div class="p-3.5 bg-slate-50/70 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-700 space-y-2">
      <div
        v-for="item in annotations"
        :key="item.step"
        class="flex items-start gap-2.5 p-2 rounded-lg transition-colors cursor-pointer"
        :class="activeStep === item.step
          ? 'bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60'
          : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'"
        @mouseenter="setActiveStep(item.step)"
        @click="selectStep(item.step)"
      >
        <span
          class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0 mt-0.5"
          :class="activeStep === item.step ? 'bg-red-600' : 'bg-red-500/90'"
        >
          {{ item.step }}
        </span>
        <div class="min-w-0">
          <p class="font-bold text-slate-900 dark:text-white" :class="isLargeText ? 'text-base' : 'text-sm'">
            {{ item.label }}
          </p>
          <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-sm' : 'text-xs'">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- 크게 보기 라이트박스 모달 -->
    <UModal v-model:open="isModalOpen" :ui="{ content: 'max-w-6xl w-full' }">
      <template #content>
        <div class="p-4 sm:p-6 space-y-4 bg-white dark:bg-slate-900">
          <div class="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-3">
            <div class="flex items-center gap-2">
              <UIcon name="i-heroicons-photo" class="w-5 h-5 text-brand-blue" />
              <h3 class="text-lg font-black text-slate-900 dark:text-white">{{ title }}</h3>
            </div>
            <UButton
              icon="i-heroicons-x-mark"
              color="neutral"
              variant="ghost"
              class="cursor-pointer"
              @click="closeModal"
            />
          </div>

          <div class="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950">
            <img :src="src" :alt="alt" class="w-full h-auto block" />
            <div
              v-for="item in annotations"
              :key="`modal-${item.step}`"
              class="absolute rounded-md transition-all duration-200 cursor-pointer"
              :class="activeStep === item.step
                ? 'border-[3px] border-red-600 bg-red-500/15 shadow-lg z-20'
                : 'border-2 border-red-500/90 bg-red-500/5 hover:bg-red-500/15 z-10'"
              :style="{
                left: `${item.x}%`,
                top: `${item.y}%`,
                width: `${item.w}%`,
                height: `${item.h}%`
              }"
              @mouseenter="setActiveStep(item.step)"
              @click="selectStep(item.step)"
            >
              <span
                class="absolute -top-3.5 -left-3.5 w-7 h-7 rounded-full flex items-center justify-center text-sm font-black text-white shadow-md"
                :class="activeStep === item.step
                  ? 'bg-red-600 scale-125 ring-4 ring-red-300/80'
                  : 'bg-red-500'"
              >
                {{ item.step }}
              </span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
            <div
              v-for="item in annotations"
              :key="`modal-note-${item.step}`"
              class="flex items-start gap-2.5 p-3 rounded-xl border transition-colors cursor-pointer"
              :class="activeStep === item.step
                ? 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-700'
                : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'"
              @mouseenter="setActiveStep(item.step)"
              @click="selectStep(item.step)"
            >
              <span class="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                {{ item.step }}
              </span>
              <div>
                <p class="font-bold text-sm text-slate-900 dark:text-white">{{ item.label }}</p>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{{ item.description }}</p>
              </div>
            </div>
          </div>

          <div class="flex justify-end pt-2">
            <UButton
              color="neutral"
              variant="outline"
              label="닫기"
              class="cursor-pointer font-bold px-6"
              @click="closeModal"
            />
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

export interface GuideAnnotation {
  step: number
  label: string
  description: string
  x: number
  y: number
  w: number
  h: number
}

const props = defineProps<{
  src: string
  alt: string
  title: string
  annotations: GuideAnnotation[]
  isLargeText?: boolean
}>()

const activeStep = ref<number>(props.annotations[0]?.step ?? 1)
const isModalOpen = ref(false)

const setActiveStep = (step: number) => {
  activeStep.value = step
}

const selectStep = (step: number) => {
  activeStep.value = step
}

const openModal = () => {
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}
</script>

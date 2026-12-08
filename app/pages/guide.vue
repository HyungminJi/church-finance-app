<template>
  <div class="max-w-6xl mx-auto space-y-8 pb-12" :class="isLargeText ? 'text-lg leading-relaxed' : 'text-base'">
    <!-- 화면용 가이드 영역 (인쇄 시 숨김) -->
    <div class="no-print space-y-8">
      <!-- 상단 환영 및 액션 헤더 -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="space-y-2">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold">
            <UIcon name="i-heroicons-book-open" class="w-4 h-4" />
            <span>{{ churchInfo?.name || '우리 교회' }} 재정관리 도우미</span>
          </div>
          <h2 class="font-black text-slate-900 dark:text-white tracking-tight" :class="isLargeText ? 'text-3xl' : 'text-2xl'">
            처음이셔도 걱정 마세요! 순서대로 따라 하시면 됩니다.
          </h2>
          <p class="text-slate-600 dark:text-slate-300 break-keep" :class="isLargeText ? 'text-lg' : 'text-sm'">
            실제 화면 캡처 위의 <span class="font-bold text-red-600 dark:text-red-400">빨간 번호(①, ②, ③)</span> 순서대로 클릭하시면 쉽게 처리하실 수 있습니다.<br class="hidden sm:inline" /> (이미지를 누르면 크게 확대됩니다)
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <UButton
            :icon="isLargeText ? 'i-heroicons-magnifying-glass-minus' : 'i-heroicons-magnifying-glass-plus'"
            color="neutral"
            variant="outline"
            :label="isLargeText ? '보통 글씨로 보기' : '글자 크게 보기'"
            class="cursor-pointer font-bold w-[152px] justify-center"
            @click="toggleLargeText"
          />
          <UButton
            v-if="canEdit"
            icon="i-heroicons-document-text"
            color="neutral"
            variant="outline"
            :label="showPrintPreview ? '미리보기 닫기' : 'A4 요약본 미리보기'"
            class="cursor-pointer font-bold w-[166px] justify-center"
            @click="togglePrintPreview"
          />
          <UButton
            v-if="canEdit"
            icon="i-heroicons-printer"
            color="primary"
            label="A4 퀵 가이드 인쇄"
            class="cursor-pointer font-bold shadow-sm"
            @click="handlePrintQuickGuide"
          />
        </div>
      </div>

      <!-- A4 요약본 미리보기 (토글 시 표시) -->
      <div
        v-if="canEdit && showPrintPreview"
        class="bg-slate-100 dark:bg-slate-900/70 p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-4"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
            <UIcon name="i-heroicons-printer" class="w-5 h-5 text-brand-blue" />
            <span>재정부실 PC 옆에 출력해 붙여두기 좋은 A4 1장 요약본입니다.</span>
          </div>
          <UButton
            icon="i-heroicons-printer"
            color="primary"
            size="sm"
            label="지금 인쇄하기"
            class="cursor-pointer font-bold"
            @click="handlePrintQuickGuide"
          />
        </div>

        <div class="bg-white text-slate-900 rounded-xl shadow-md border border-slate-200 p-8 max-w-[210mm] mx-auto space-y-5 text-sm">
          <div class="border-b-2 border-slate-900 pb-3 flex items-end justify-between">
            <div>
              <p class="text-xs font-bold text-slate-500">Ledgerrection 교회 재정관리 시스템</p>
              <h3 class="text-xl font-black text-slate-900">
                {{ churchInfo?.name || '우리 교회' }} 주일 재정 업무 A4 퀵 가이드
              </h3>
            </div>
            <span class="text-xs font-bold text-slate-500">{{ currentFiscalYear }}년도 회계 기준</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="border border-slate-300 rounded-lg p-4 space-y-2">
              <h4 class="font-black text-base text-slate-900 border-b border-slate-200 pb-1.5">1. 최초 1회 초기 세팅 (관리자)</h4>
              <ol class="list-decimal list-inside space-y-1.5 text-slate-700">
                <li><strong>교회 정보·직인 등록</strong>: [환경설정 &gt; 교회 정보]에서 주소·로고·직인(도장) 저장</li>
                <li><strong>통장 등록</strong>: [기초코드 &gt; 통장 관리]에서 사용 중인 교회 계좌 등록</li>
                <li><strong>계정과목 확인</strong>: [기초코드 &gt; 계정과목]에서 수입/지출 항목 점검</li>
                <li><strong>성도·권한 등록</strong>: [기초코드 &gt; 성도/헌금자]에서 교인 등록 및 실무자 권한 부여</li>
              </ol>
            </div>

            <div class="border border-slate-300 rounded-lg p-4 space-y-2">
              <h4 class="font-black text-base text-slate-900 border-b border-slate-200 pb-1.5">2. 매주 주일 반복 업무 (실무자)</h4>
              <ol class="list-decimal list-inside space-y-1.5 text-slate-700">
                <li><strong>헌금 입력</strong>: [전표입력] 개별 등록 또는 [엑셀 일괄 업로드] 사용</li>
                <li><strong>지출 입력</strong>: [전표입력 &gt; 새 전표 작성]에서 지출 계정과 통장 선택 후 저장</li>
                <li><strong>전표 점검</strong>: [전표입력 &gt; 전표 목록]에서 날짜·금액·적요 이상 유무 확인</li>
                <li><strong>장부 잔액 확인</strong>: [장부관리]에서 통장별 잔액과 실물 통장 잔액 대조</li>
              </ol>
            </div>

            <div class="border border-slate-300 rounded-lg p-4 space-y-2">
              <h4 class="font-black text-base text-slate-900 border-b border-slate-200 pb-1.5">3. 월말 보고서 &amp; 연말 마감</h4>
              <ol class="list-decimal list-inside space-y-1.5 text-slate-700">
                <li><strong>월말 보고서</strong>: [재무보고서]에서 결산보고서·합계잔액시산표 A4 인쇄</li>
                <li><strong>기부금 영수증</strong>: [장부관리 &gt; 기부금 영수증]에서 성도 검색 후 직인 포함 출력</li>
                <li><strong>연말 장부 마감</strong>: [환경설정 &gt; 장부 마감] 실행 시 차기년도 1/1 이월금 자동 생성</li>
              </ol>
            </div>

            <div class="border border-slate-300 rounded-lg p-4 space-y-2">
              <h4 class="font-black text-base text-slate-900 border-b border-slate-200 pb-1.5">4. 자주 겪는 문제 해결 (비상 체크)</h4>
              <ul class="list-disc list-inside space-y-1.5 text-slate-700">
                <li><strong>전표 수정이 안 될 때</strong>: 장부 마감일 이전 날짜인지 [환경설정 &gt; 장부 마감] 확인</li>
                <li><strong>직인이 안 찍힐 때</strong>: [환경설정 &gt; 교회 정보]에서 직인 이미지가 저장되었는지 확인</li>
                <li><strong>비밀번호 분실 시</strong>: 교회 최고관리자(Admin)에게 비밀번호 초기화 요청</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- 권한별 맞춤형 탭 영역 -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
        <UTabs v-model="activeTab" :items="tabItems" variant="pill" class="w-full" :ui="{ list: 'mb-6' }">
          <!-- 탭 1: 재정 실무자 (Manager) -->
          <template #manager>
            <div class="space-y-10 pt-2">
              <!-- 섹션 A: 매주 주일 업무 -->
              <section class="space-y-5">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-black">1</div>
                  <div>
                    <h3 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-2xl' : 'text-xl'">
                      매주 주일 재정 업무 (화면 보며 따라하기)
                    </h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm">주일 예배 후 아래 순서대로 빨간 번호(①→②→③)를 따라 클릭하시면 됩니다.</p>
                  </div>
                </div>

                <div class="space-y-6">
                  <div
                    v-for="step in managerWeeklySteps"
                    :key="step.step"
                    class="rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 bg-slate-50/70 dark:bg-slate-900/40 space-y-5"
                  >
                    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2">
                          <span class="px-2.5 py-0.5 rounded-full bg-brand-blue text-white text-xs font-black">STEP {{ step.step }}</span>
                          <h4 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-xl' : 'text-lg'">
                            {{ step.title }}
                          </h4>
                        </div>
                        <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                          {{ step.description }}
                        </p>
                        <p v-if="step.tip" class="text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg px-3 py-2 font-medium inline-block">
                          💡 팁: {{ step.tip }}
                        </p>
                      </div>
                      <div class="flex flex-wrap gap-2 shrink-0">
                        <UButton
                          v-for="action in step.actions"
                          :key="action.path + action.label"
                          :color="action.primary ? 'primary' : 'neutral'"
                          :variant="action.primary ? 'solid' : 'outline'"
                          :icon="action.icon"
                          :label="action.label"
                          size="sm"
                          class="cursor-pointer font-bold"
                          @click="goTo(action.path)"
                        />
                      </div>
                    </div>

                    <!-- 실제 화면 캡처 + 번호 주석 -->
                    <div v-if="step.screenshots && step.screenshots.length > 0" class="space-y-5">
                      <GuideAnnotatedImage
                        v-for="shot in step.screenshots"
                        :key="shot.src"
                        :src="shot.src"
                        :alt="shot.alt"
                        :title="shot.title"
                        :annotations="shot.annotations"
                        :is-large-text="isLargeText"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <!-- 섹션 B: 월말 보고서 및 연말 영수증 -->
              <section class="space-y-5">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black">2</div>
                  <div>
                    <h3 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-2xl' : 'text-xl'">
                      월말 보고서 인쇄 &amp; 연말 기부금 영수증
                    </h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm">당회·제직회 보고서와 성도님 연말정산 영수증을 바로 출력할 수 있습니다.</p>
                  </div>
                </div>

                <div class="space-y-6">
                  <div
                    v-for="item in managerPeriodicSteps"
                    :key="item.title"
                    class="rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 bg-white dark:bg-slate-900/30 space-y-5"
                  >
                    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2 text-slate-900 dark:text-white">
                          <UIcon :name="item.icon" class="w-5 h-5 text-brand-blue shrink-0" />
                          <h4 class="font-black" :class="isLargeText ? 'text-xl' : 'text-lg'">{{ item.title }}</h4>
                        </div>
                        <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                          {{ item.description }}
                        </p>
                      </div>
                      <div class="flex flex-wrap gap-2 shrink-0">
                        <UButton
                          v-for="action in item.actions"
                          :key="action.path + action.label"
                          :color="action.primary ? 'primary' : 'neutral'"
                          :variant="action.primary ? 'solid' : 'outline'"
                          :icon="action.icon"
                          :label="action.label"
                          size="sm"
                          class="cursor-pointer font-bold"
                          @click="goTo(action.path)"
                        />
                      </div>
                    </div>

                    <GuideAnnotatedImage
                      v-if="item.screenshot"
                      :src="item.screenshot.src"
                      :alt="item.screenshot.alt"
                      :title="item.screenshot.title"
                      :annotations="item.screenshot.annotations"
                      :is-large-text="isLargeText"
                    />
                  </div>
                </div>
              </section>
            </div>
          </template>

          <!-- 탭 2: 교회 관리자 (Admin) -->
          <template #admin>
            <div class="space-y-10 pt-2">
              <section class="space-y-5">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-black">1</div>
                  <div>
                    <h3 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-2xl' : 'text-xl'">
                      최초 1회 초기 세팅 체크리스트
                    </h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm">시스템을 처음 시작할 때 아래 순서대로 등록해 두시면 바로 운영할 수 있습니다.</p>
                  </div>
                </div>

                <div class="space-y-6">
                  <div
                    v-for="step in adminSetupSteps"
                    :key="step.step"
                    class="rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 bg-slate-50/70 dark:bg-slate-900/40 space-y-5"
                  >
                    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2">
                          <span class="px-2.5 py-0.5 rounded-full bg-brand-blue text-white text-xs font-black">STEP {{ step.step }}</span>
                          <h4 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-xl' : 'text-lg'">
                            {{ step.title }}
                          </h4>
                        </div>
                        <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                          {{ step.description }}
                        </p>
                      </div>
                      <div class="shrink-0">
                        <UButton
                          color="primary"
                          :icon="step.icon"
                          :label="step.actionLabel"
                          size="sm"
                          class="cursor-pointer font-bold"
                          @click="goTo(step.path)"
                        />
                      </div>
                    </div>

                    <GuideAnnotatedImage
                      v-if="step.screenshot"
                      :src="step.screenshot.src"
                      :alt="step.screenshot.alt"
                      :title="step.screenshot.title"
                      :annotations="step.screenshot.annotations"
                      :is-large-text="isLargeText"
                    />
                  </div>
                </div>
              </section>

              <section class="space-y-5">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-black">2</div>
                  <div>
                    <h3 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-2xl' : 'text-xl'">
                      연말 장부 마감·자동 이월 및 데이터 백업
                    </h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm">회계 연도가 바뀔 때 안전하게 마감하고 전체 데이터를 엑셀로 보관하세요.</p>
                  </div>
                </div>

                <div class="rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 bg-white dark:bg-slate-900/30 space-y-5">
                  <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div class="space-y-2">
                      <div class="flex items-center gap-2 font-black text-slate-900 dark:text-white">
                        <UIcon name="i-heroicons-lock-closed" class="w-5 h-5 text-amber-500" />
                        <span :class="isLargeText ? 'text-xl' : 'text-lg'">장부 마감 및 자동 이월</span>
                      </div>
                      <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                        [환경설정 &gt; 장부 마감]에서 마감일을 지정하면 그 이전 전표의 실수 수정을 막아줍니다. 동시에 마감일 기준 통장별 잔액을 계산해 <strong>다음 해 1월 1일 전년이월금(90-04) 전표를 자동으로 생성</strong>해 줍니다. 마감을 해제하면 자동 생성된 이월 전표만 안전하게 취소됩니다.
                      </p>
                    </div>
                    <div class="flex flex-wrap gap-2 shrink-0">
                      <UButton
                        color="primary"
                        icon="i-heroicons-cog-8-tooth"
                        label="장부 마감 이동"
                        size="sm"
                        class="cursor-pointer font-bold"
                        @click="goTo('/settings')"
                      />
                      <UButton
                        color="success"
                        icon="i-heroicons-table-cells"
                        label="데이터 백업 이동"
                        size="sm"
                        class="cursor-pointer font-bold"
                        @click="goTo('/settings')"
                      />
                    </div>
                  </div>

                  <GuideAnnotatedImage
                    :src="closingScreenshot.src"
                    :alt="closingScreenshot.alt"
                    :title="closingScreenshot.title"
                    :annotations="closingScreenshot.annotations"
                    :is-large-text="isLargeText"
                  />
                </div>
              </section>
            </div>
          </template>

          <!-- 탭 3: 일반 성도 (User) -->
          <template #user>
            <div class="space-y-4 pt-2">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="rounded-xl border border-slate-200 dark:border-slate-700 p-5 bg-slate-50/70 dark:bg-slate-900/40 flex flex-col justify-between gap-4">
                  <div class="space-y-2">
                    <div class="flex items-center gap-2 text-brand-blue font-bold">
                      <UIcon name="i-heroicons-squares-2x2" class="w-5 h-5" />
                      <span :class="isLargeText ? 'text-xl' : 'text-base'">1. 나의 헌금 현황 보기</span>
                    </div>
                    <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                      로그인 후 첫 화면(대시보드)에서 올해 나의 연간·월별 헌금 내역과 통계를 한눈에 확인하실 수 있습니다.
                    </p>
                  </div>
                  <UButton
                    color="primary"
                    icon="i-heroicons-home"
                    label="대시보드로 이동"
                    size="sm"
                    class="cursor-pointer font-bold self-start"
                    @click="goTo('/')"
                  />
                </div>

                <div class="rounded-xl border border-slate-200 dark:border-slate-700 p-5 bg-slate-50/70 dark:bg-slate-900/40 flex flex-col justify-between gap-4">
                  <div class="space-y-2">
                    <div class="flex items-center gap-2 text-brand-blue font-bold">
                      <UIcon name="i-heroicons-key" class="w-5 h-5" />
                      <span :class="isLargeText ? 'text-xl' : 'text-base'">2. 비밀번호 변경</span>
                    </div>
                    <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                      처음 발급받은 비밀번호는 [환경설정 &gt; 내 계정]에서 본인만 아는 안전한 비밀번호로 변경해 사용해 주세요.
                    </p>
                  </div>
                  <UButton
                    color="neutral"
                    variant="outline"
                    icon="i-heroicons-cog-8-tooth"
                    label="내 계정 설정 이동"
                    size="sm"
                    class="cursor-pointer font-bold self-start"
                    @click="goTo('/settings')"
                  />
                </div>

                <div class="rounded-xl border border-slate-200 dark:border-slate-700 p-5 bg-slate-50/70 dark:bg-slate-900/40 flex flex-col justify-between gap-4">
                  <div class="space-y-2">
                    <div class="flex items-center gap-2 text-brand-blue font-bold">
                      <UIcon name="i-heroicons-document-check" class="w-5 h-5" />
                      <span :class="isLargeText ? 'text-xl' : 'text-base'">3. 기부금 영수증 발급</span>
                    </div>
                    <p class="text-slate-600 dark:text-slate-300" :class="isLargeText ? 'text-base' : 'text-sm'">
                      연말정산용 기부금 영수증이 필요하신 경우 교회 재정부(담당 간사·집사님)에 요청하시면 교회 직인이 찍힌 정식 영수증을 발급받으실 수 있습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </UTabs>
      </div>

      <!-- 자주 묻는 질문 (FAQ) -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
            <UIcon name="i-heroicons-question-mark-circle" class="w-6 h-6" />
          </div>
          <div>
            <h3 class="font-black text-slate-900 dark:text-white" :class="isLargeText ? 'text-2xl' : 'text-xl'">
              자주 묻는 질문 (FAQ)
            </h3>
            <p class="text-slate-500 dark:text-slate-400 text-sm">질문을 클릭하시면 해결 방법을 바로 보실 수 있습니다.</p>
          </div>
        </div>

        <UAccordion
          :items="faqItems"
          :ui="{
            trigger: 'cursor-pointer py-4 font-bold text-slate-900 dark:text-slate-100',
            body: 'text-slate-600 dark:text-slate-300 leading-relaxed pb-4'
          }"
        />
      </div>
    </div>

    <!-- A4 인쇄 전용 퀵 가이드 (화면에서는 숨기고 인쇄 시에만 1장 분량으로 깔끔하게 출력) -->
    <div id="printable-quick-guide" class="hidden print:block bg-white text-black">
      <div class="border-b-2 border-black pb-3 mb-5 flex items-end justify-between">
        <div>
          <p class="text-xs font-bold text-gray-600">Ledgerrection 교회 재정관리 시스템</p>
          <h1 class="text-2xl font-black text-black mt-0.5">
            {{ churchInfo?.name || '우리 교회' }} 주일 재정 업무 A4 퀵 가이드
          </h1>
        </div>
        <div class="text-right text-xs font-bold text-gray-700">
          <p>{{ currentFiscalYear }}년도 회계 기준</p>
          <p>재정부실 비치용 요약본</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-5">
        <div class="border border-gray-400 rounded-md p-4">
          <h2 class="text-base font-black border-b border-gray-300 pb-1.5 mb-2.5">1. 최초 1회 초기 세팅 (관리자)</h2>
          <ol class="list-decimal list-inside space-y-2 text-xs leading-relaxed">
            <li><strong>교회 정보·직인 등록</strong>: [환경설정 &gt; 교회 정보]에서 주소, 로고, 직인(도장) 이미지 저장</li>
            <li><strong>통장 등록</strong>: [기초코드 &gt; 통장 관리]에서 사용 중인 교회 계좌/현금 등록</li>
            <li><strong>계정과목 확인</strong>: [기초코드 &gt; 계정과목]에서 수입/지출 계정 항목 확인</li>
            <li><strong>성도 및 권한 등록</strong>: [기초코드 &gt; 성도/헌금자]에서 교인 등록 및 재정 실무자 로그인 권한 부여</li>
          </ol>
        </div>

        <div class="border border-gray-400 rounded-md p-4">
          <h2 class="text-base font-black border-b border-gray-300 pb-1.5 mb-2.5">2. 매주 주일 반복 업무 (재정 실무자)</h2>
          <ol class="list-decimal list-inside space-y-2 text-xs leading-relaxed">
            <li><strong>헌금 입력</strong>: [전표입력] 개별 등록 또는 [전표입력 &gt; 엑셀 업로드]로 일괄 등록</li>
            <li><strong>지출 입력</strong>: [전표입력 &gt; 새 전표 작성]에서 지출 계정과 활성 통장 선택 후 저장</li>
            <li><strong>전표 목록 점검</strong>: [전표입력 &gt; 전표 목록]에서 금주 입력 건의 날짜·금액·적요 확인</li>
            <li><strong>장부 잔액 대조</strong>: [장부관리 &gt; 원장 조회]에서 통장별 잔액과 실물 통장 잔액 일치 확인</li>
          </ol>
        </div>

        <div class="border border-gray-400 rounded-md p-4">
          <h2 class="text-base font-black border-b border-gray-300 pb-1.5 mb-2.5">3. 월말 보고서 &amp; 연말 마감</h2>
          <ol class="list-decimal list-inside space-y-2 text-xs leading-relaxed">
            <li><strong>결산/시산표 인쇄</strong>: [재무보고서]에서 결산보고서·합계잔액시산표 조회 후 A4 인쇄</li>
            <li><strong>기부금 영수증</strong>: [장부관리 &gt; 기부금 영수증]에서 성도 검색 후 교회 직인 포함 인쇄</li>
            <li><strong>연말 장부 마감</strong>: [환경설정 &gt; 장부 마감] 실행 시 이전 전표 잠금 및 차기년도 1/1 전년이월금(90-04) 자동 생성</li>
            <li><strong>정기 엑셀 백업</strong>: [환경설정 &gt; 데이터 백업]에서 전체 전표·성도 명단 엑셀 보관</li>
          </ol>
        </div>

        <div class="border border-gray-400 rounded-md p-4">
          <h2 class="text-base font-black border-b border-gray-300 pb-1.5 mb-2.5">4. 자주 겪는 문제 해결 (비상 체크)</h2>
          <ul class="list-disc list-inside space-y-2 text-xs leading-relaxed">
            <li><strong>전표 수정/삭제가 안 될 때</strong>: 입력 날짜가 [환경설정 &gt; 장부 마감] 기준일 이전인지 확인</li>
            <li><strong>엑셀 업로드 시 헌금자가 안 맞을 때</strong>: [기초코드 &gt; 성도/헌금자]의 등록 이름과 엑셀 이름 일치 여부 확인</li>
            <li><strong>영수증에 직인이 안 찍힐 때</strong>: [환경설정 &gt; 교회 정보]에 직인(도장) 이미지가 등록되어 있는지 확인</li>
            <li><strong>비밀번호를 잊어버렸을 때</strong>: 교회 최고관리자(Admin)에게 비밀번호 초기화 요청</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-300 pt-3 flex items-center justify-between text-[11px] text-gray-600">
        <span>※ 상세 안내 및 화면 바로가기는 로그인 후 좌측 메뉴 [사용 가이드]에서 언제든 확인하실 수 있습니다.</span>
        <span>출력일: {{ todayText }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { TabsItem, AccordionItem } from '@nuxt/ui'
import type { GuideAnnotation } from '~/components/GuideAnnotatedImage.vue'
import { useAuthStore } from '~/stores/auth'

interface GuideScreenshot {
  src: string
  alt: string
  title: string
  annotations: GuideAnnotation[]
}

const authStore = useAuthStore()
const router = useRouter()

const { data: churchRes } = await useFetch('/api/churches/current')
const churchInfo = computed(() => (churchRes.value as any)?.data || null)
const currentFiscalYear = computed(() => churchInfo.value?.current_fiscal_year || new Date().getFullYear())
const canEdit = computed(() => authStore.canEdit)

const isLargeText = ref(false)
const showPrintPreview = ref(false)
const activeTab = ref<string>(canEdit.value ? 'manager' : 'user')

const tabItems = computed<TabsItem[]>(() => {
  if (!canEdit.value) {
    return [
      {
        label: '일반 성도 안내',
        icon: 'i-heroicons-user',
        value: 'user',
        slot: 'user' as const
      }
    ]
  }
  return [
    {
      label: '재정 실무자 (주일 업무)',
      icon: 'i-heroicons-pencil-square',
      value: 'manager',
      slot: 'manager' as const
    },
    {
      label: '교회 관리자 (초기 세팅·마감)',
      icon: 'i-heroicons-shield-check',
      value: 'admin',
      slot: 'admin' as const
    },
    {
      label: '일반 성도 안내',
      icon: 'i-heroicons-user',
      value: 'user',
      slot: 'user' as const
    }
  ]
})

const managerWeeklySteps: Array<{
  step: number
  title: string
  description: string
  tip?: string
  actions: Array<{ label: string; path: string; icon: string; primary: boolean }>
  screenshots?: GuideScreenshot[]
}> = [
  {
    step: 1,
    title: '개별 전표 입력 및 전표 목록 확인 (수입·지출)',
    description: '건수가 적은 헌금이나 주간 지출 내역은 [전표입력] 화면에서 [새 전표 작성] 버튼으로 바로 등록하고, 날짜별로 조회해 오타 여부를 점검합니다.',
    tip: '미사용 처리된 옛날 통장은 실수 방지를 위해 전표 등록 목록에 나타나지 않으며, 마감일 이전 전표는 삭제가 잠깁니다.',
    actions: [
      { label: '전표입력 화면 이동', path: '/entries', icon: 'i-heroicons-pencil-square', primary: true }
    ],
    screenshots: [
      {
        src: '/images/guide/entries-list.png',
        alt: '전표 목록 및 새 전표 작성 화면 안내',
        title: '화면 안내 1-1: 전표 목록 조회 및 [새 전표 작성] 열기 (/entries)',
        annotations: [
          { step: 1, label: '전체 / 수입(헌금) / 지출 구분 탭', description: '보고 싶은 전표 유형을 먼저 선택할 수 있습니다.', x: 25.0, y: 29.5, w: 20.5, h: 5.0 },
          { step: 2, label: '조회 기간·검색어 입력 후 [조회하기]', description: '시작일과 종료일을 지정하고 [조회하기] 버튼을 누릅니다.', x: 26.8, y: 42.8, w: 49.8, h: 12.6 },
          { step: 3, label: '[새 전표 작성] 버튼 클릭', description: '새로운 수입(헌금) 또는 지출 전표를 입력할 때 이 버튼을 누르면 아래의 전표 작성 창이 열립니다.', x: 77.6, y: 50.2, w: 9.6, h: 5.2 },
          { step: 4, label: '전표 목록 확인 및 [삭제]', description: '등록된 전표의 날짜·금액·적요를 확인하고, 잘못 입력한 건은 우측 [삭제]로 정리합니다.', x: 24.8, y: 63.0, w: 70.6, h: 33.0 }
        ]
      },
      {
        src: '/images/guide/entries-create-modal.png',
        alt: '새 전표 작성 모달 입력 순서 안내',
        title: '화면 안내 1-2: [새 전표 작성] 팝업창 입력 및 저장 순서',
        annotations: [
          { step: 1, label: '수입(헌금) / 지출(운영비) 유형 선택', description: '헌금 등 수입이면 [수입 (헌금 등)], 비용 지출이면 [지출 (운영비 등)] 버튼을 먼저 누릅니다.', x: 29.4, y: 17.0, w: 41.3, h: 5.6 },
          { step: 2, label: '전표 일자·계정과목·자금/통장 선택', description: '거래 날짜를 확인하고 해당하는 계정과목과 실제로 돈이 오간 통장을 선택합니다.', x: 29.0, y: 25.5, w: 42.0, h: 18.6 },
          { step: 3, label: '헌금자 검색 및 연결 (수입 전표 시)', description: '[검색] 버튼을 눌러 성도(헌금자)를 선택해 두면 연말 기부금 영수증에 자동 합산됩니다.', x: 30.2, y: 47.6, w: 39.6, h: 8.6 },
          { step: 4, label: '금액 및 적요(상세 내역) 입력', description: '금액을 숫자로 입력하고, 나중에 알아보기 쉽게 적요(예: 11월 전기요금, 주일 십일조)를 적습니다.', x: 29.0, y: 62.6, w: 42.1, h: 20.2 },
          { step: 5, label: '[전표 저장하기] 버튼 클릭', description: '입력 내용을 확인한 뒤 파란색 [전표 저장하기] 버튼을 누르면 전표 등록이 완료됩니다.', x: 59.2, y: 88.2, w: 11.8, h: 5.6 }
        ]
      }
    ]
  },
  {
    step: 2,
    title: '주일 헌금 엑셀 일괄 업로드 (대량 등록)',
    description: '주일 헌금 건수가 많을 때는 표준 엑셀 양식에 정리한 뒤 [헌금 엑셀 대량 업로드] 화면에서 한 번에 올리시면 빠르고 정확합니다.',
    tip: '엑셀의 헌금자 성함이 [기초코드 > 헌금자 통합관리]의 성함과 일치해야 성도별 통계 및 기부금 영수증에 자동 합산됩니다.',
    actions: [
      { label: '엑셀 일괄 업로드 이동', path: '/entries/excel-upload', icon: 'i-heroicons-arrow-up-tray', primary: true }
    ],
    screenshots: [
      {
        src: '/images/guide/entries-excel.png',
        alt: '헌금 엑셀 대량 업로드 화면 안내',
        title: '화면 안내: 헌금 엑셀 대량 업로드 (/entries/excel-upload)',
        annotations: [
          { step: 1, label: '[헌금 엑셀 대량 업로드] 탭 선택', description: '전표입력 상단 메뉴에서 대량 업로드 화면으로 이동합니다.', x: 38.2, y: 15.5, w: 10.8, h: 7.6 },
          { step: 2, label: '[업로드용 표준 양식 받기] 클릭', description: '처음 사용하실 때는 표준 엑셀 양식을 먼저 내려받아 그 형식에 맞춰 작성해 주세요.', x: 78.7, y: 31.2, w: 14.8, h: 5.2 },
          { step: 3, label: '입금 통장 선택 후 엑셀 파일 업로드', description: '헌금이 입금될 활성 통장을 고른 뒤, 아래 영역에 엑셀 파일을 올려 일괄 저장합니다.', x: 26.6, y: 49.8, w: 14.2, h: 5.8 }
        ]
      }
    ]
  },
  {
    step: 3,
    title: '장부(원장) 조회 및 통장 잔액 대조',
    description: '입력이 끝나면 [장부관리 > 원장]에서 통장별 잔액과 실제 은행 통장 잔액이 일치하는지 확인하시면 주일 업무가 마무리됩니다.',
    tip: '과거에 쓰다가 해지한 비활성 통장도 장부 조회 화면에서는 "(미사용)" 표시와 함께 이전 내역을 확인할 수 있습니다.',
    actions: [
      { label: '장부관리(원장) 이동', path: '/ledgers', icon: 'i-heroicons-book-open', primary: true },
      { label: '총계정원장 이동', path: '/ledgers/total-account', icon: 'i-heroicons-document-magnifying-glass', primary: false }
    ],
    screenshots: [
      {
        src: '/images/guide/ledgers-view.png',
        alt: '장부관리 원장 조회 화면 안내',
        title: '화면 안내: 장부(원장) 조회 및 잔액 확인 (/ledgers)',
        annotations: [
          { step: 1, label: '조회 기간 선택 (이번달 / 올해 빠른 버튼)', description: '원하는 시작일·종료일을 고르거나 아래 [이번달]/[올해] 버튼을 눌러 기간을 맞춥니다.', x: 44.8, y: 32.0, w: 25.2, h: 9.5 },
          { step: 2, label: '자금/통장 선택', description: '전체 통장 또는 특정 교회 통장을 골라 실물 통장 잔액과 대조합니다.', x: 71.7, y: 32.0, w: 15.8, h: 5.2 },
          { step: 3, label: '[엑셀 다운로드] 버튼', description: '조회된 원장 내역을 엑셀 파일로 저장해 별도 보관할 수 있습니다.', x: 47.8, y: 42.5, w: 10.4, h: 5.2 },
          { step: 4, label: '날짜별 수입·지출 및 잔액 확인', description: '전기이월금부터 날짜별 수입(대변)·지출(차변)과 최종 잔액을 한눈에 확인합니다.', x: 43.5, y: 56.8, w: 54.4, h: 39.0 }
        ]
      }
    ]
  }
]

const managerPeriodicSteps: Array<{
  title: string
  icon: string
  description: string
  actions: Array<{ label: string; path: string; icon: string; primary: boolean }>
  screenshot?: GuideScreenshot
}> = [
  {
    title: '연말 기부금 영수증 발급 (교회 직인 자동 인쇄)',
    icon: 'i-heroicons-document-check',
    description: '성도님별 연간 헌금 합계를 조회하고 기부금 영수증을 출력합니다. 환경설정에 등록해 둔 교회 직인(도장)이 대표자란에 자동으로 찍혀 A4 규격으로 인쇄됩니다.',
    actions: [
      { label: '기부금 영수증 이동', path: '/ledgers/receipts', icon: 'i-heroicons-printer', primary: true }
    ],
    screenshot: {
      src: '/images/guide/ledgers-receipts.png',
      alt: '기부금 영수증 조회 및 정식 발급 화면 안내',
      title: '화면 안내: 연말 기부금 영수증 조회 및 발급 (/ledgers/receipts)',
      annotations: [
        { step: 1, label: '귀속연도 선택 및 성도 이름 입력', description: '발급할 연도를 선택하고 성도 이름을 입력합니다. (비워두면 전체 성도가 조회됩니다)', x: 24.2, y: 36.2, w: 58.0, h: 5.2 },
        { step: 2, label: '[조회하기] 버튼 클릭', description: '입력한 조건으로 해당 연도의 성도별 헌금 합계 명단을 불러옵니다.', x: 86.4, y: 36.2, w: 9.6, h: 5.2 },
        { step: 3, label: '성도별 [정식 발급] 버튼 클릭', description: '우측 [정식 발급]을 누르면 교회 직인이 자동 합성된 기부금 영수증을 바로 인쇄할 수 있습니다.', x: 90.0, y: 64.0, w: 5.6, h: 4.4 }
      ]
    }
  },
  {
    title: '월말 결산보고서 & 합계잔액시산표 A4 인쇄',
    icon: 'i-heroicons-document-chart-bar',
    description: '당회·제직회 보고용 결산보고서와 합계잔액시산표를 기간별로 조회한 뒤, 우측 상단 [인쇄] 버튼으로 A4 용지에 깔끔하게 출력할 수 있습니다.',
    actions: [
      { label: '결산보고서 이동', path: '/reports', icon: 'i-heroicons-chart-pie', primary: true },
      { label: '합계잔액시산표 이동', path: '/reports/trial-balance', icon: 'i-heroicons-scale', primary: false }
    ]
  }
]

const adminSetupSteps: Array<{
  step: number
  title: string
  description: string
  icon: string
  actionLabel: string
  path: string
  screenshot?: GuideScreenshot
}> = [
  {
    step: 1,
    title: '교회 정보·로고·직인(도장) 등록',
    description: '교회명, 대표자(담임목사님), 고유번호, 도로명주소와 함께 교회 로고 및 직인 이미지를 등록해 주세요. 등록된 직인은 기부금 영수증에 자동 반영됩니다.',
    icon: 'i-heroicons-building-library',
    actionLabel: '교회 정보 설정 이동',
    path: '/settings',
    screenshot: {
      src: '/images/guide/settings-church.png',
      alt: '환경설정 교회 정보 및 직인 등록 화면 안내',
      title: '화면 안내: 교회 정보·주소·직인 등록 (/settings)',
      annotations: [
        { step: 1, label: '[교회 정보] 탭 선택', description: '환경설정 상단에서 두 번째 탭인 [교회 정보]를 클릭합니다.', x: 32.2, y: 22.2, w: 7.8, h: 6.0 },
        { step: 2, label: '교회명·대표자·고유번호·연락처 입력', description: '기부금 영수증과 결산보고서에 인쇄될 공식 교회 정보를 입력합니다.', x: 24.2, y: 47.5, w: 71.8, h: 17.0 },
        { step: 3, label: '[주소 검색]으로 도로명주소 입력', description: '우측 [주소 검색] 버튼을 눌러 정확한 도로명주소를 선택합니다.', x: 85.4, y: 69.6, w: 10.6, h: 5.8 },
        { step: 4, label: '우측 상단 [저장하기] 클릭', description: '아래쪽 로고·직인(도장) 이미지까지 업로드한 뒤 반드시 [저장하기]를 눌러 완료합니다.', x: 85.6, y: 33.8, w: 10.4, h: 5.2 }
      ]
    }
  },
  {
    step: 2,
    title: '성도(헌금자) 등록 및 재정 실무자 로그인 권한 부여',
    description: '교인 명단을 등록하고, 재정 업무를 맡으실 집사님께 [재정 실무자(Manager)] 또는 [교회 관리자(Admin)] 로그인 계정을 부여해 주세요.',
    icon: 'i-heroicons-users',
    actionLabel: '헌금자 통합관리 이동',
    path: '/basic-codes/donors',
    screenshot: {
      src: '/images/guide/donors-manage.png',
      alt: '헌금자 통합관리 성도 추가 및 권한 부여 화면 안내',
      title: '화면 안내: 성도 등록 및 로그인 권한 부여 (/basic-codes/donors)',
      annotations: [
        { step: 1, label: '성도 / 구역·조직 / 단체 구분 탭', description: '교인, 구역, 외부 단체를 탭으로 나누어 체계적으로 관리합니다.', x: 22.5, y: 34.6, w: 26.4, h: 5.2 },
        { step: 2, label: '[대량등록] 또는 [성도 추가] 클릭', description: '새 교인을 1명씩 추가하거나, 엑셀 양식으로 전체 교인 명단을 한 번에 등록합니다.', x: 71.2, y: 70.8, w: 18.8, h: 5.2 },
        { step: 3, label: '성도 행의 [수정] 버튼으로 권한 부여', description: '재정 담당 집사님 행의 [수정]을 눌러 로그인 아이디와 [재정 실무자] 권한을 부여할 수 있습니다.', x: 83.1, y: 92.2, w: 3.8, h: 4.0 }
      ]
    }
  },
  {
    step: 3,
    title: '교회 통장 등록 & 수입·지출 계정과목 점검',
    description: '일반회계, 건축헌금, 선교헌금 등 교회에서 실제로 사용하는 통장과 수입/지출 계정과목 체계를 점검하고 필요한 항목을 추가합니다.',
    icon: 'i-heroicons-credit-card',
    actionLabel: '통장 관리 이동',
    path: '/basic-codes/bank-accounts'
  }
]

const closingScreenshot: GuideScreenshot = {
  src: '/images/guide/settings-closing.png',
  alt: '환경설정 장부 마감 및 자동 이월 화면 안내',
  title: '화면 안내: 회계 기수 설정 및 연말 장부 마감 (/settings)',
  annotations: [
    { step: 1, label: '[장부 마감] 탭 선택', description: '환경설정 상단에서 [장부 마감] 탭으로 이동합니다.', x: 41.8, y: 22.2, w: 8.0, h: 6.0 },
    { step: 2, label: '회계 기수 확인 및 [기수 저장]', description: '현재 운영 중인 회계 연도(기수)를 확인하고 새해가 되면 연도를 변경해 저장합니다.', x: 29.8, y: 62.4, w: 35.8, h: 5.8 },
    { step: 3, label: '마감 기준일 선택 및 [마감 적용]', description: '마감일을 지정해 [마감 적용]을 누르면 이전 전표가 잠기고, 차기년도 1월 1일 전년이월금(90-04) 전표가 자동 생성됩니다.', x: 29.8, y: 90.0, w: 35.8, h: 5.8 }
  ]
}

const faqItems: AccordionItem[] = [
  {
    label: 'Q1. 전표를 잘못 입력했는데 수정이나 삭제가 안 됩니다.',
    icon: 'i-heroicons-lock-closed',
    content: '해당 전표의 날짜가 [환경설정 > 장부 마감]에 설정된 마감일 이전이기 때문입니다. 회계 무결성을 위해 마감된 기간의 전표는 수정·삭제가 차단됩니다. 꼭 수정해야 한다면 교회 관리자(Admin)가 잠시 마감을 해제한 뒤 수정하고 다시 마감해 주세요.'
  },
  {
    label: 'Q2. 기부금 영수증을 인쇄했는데 교회 직인(도장)이 안 보입니다.',
    icon: 'i-heroicons-photo',
    content: '[환경설정 > 교회 정보] 탭에서 직인(도장) 이미지를 업로드하고 저장하셨는지 확인해 주세요. 직인 이미지를 등록해 두면 기부금 영수증 인쇄 및 PDF 출력 시 대표자 서명란에 자동으로 맞춰서 인쇄됩니다.'
  },
  {
    label: 'Q3. 엑셀로 헌금을 일괄 업로드할 때 주의할 점이 있나요?',
    icon: 'i-heroicons-table-cells',
    content: '첫째, 현재 사용 중인(활성 상태) 통장만 선택할 수 있습니다. 둘째, 엑셀에 적힌 헌금자 성함이 [기초코드 > 헌금자 통합관리]에 등록된 성함과 일치해야 정확한 성도별 헌금 통계 및 기부금 영수증으로 집계됩니다.'
  },
  {
    label: 'Q4. 예전에 쓰다가 해지한 통장은 삭제해야 하나요?',
    icon: 'i-heroicons-credit-card',
    content: '과거 전표 기록이 연결된 통장은 삭제하지 마시고 [기초코드 > 자금/통장관리]에서 상태를 "미사용(비활성)"으로 변경해 주세요. 그러면 신규 전표 입력 시에는 보이지 않아 실수를 막아주면서도, 과거 장부 조회 화면에서는 "(미사용)" 표시와 함께 이전 기록을 안전하게 확인할 수 있습니다.'
  },
  {
    label: 'Q5. 비밀번호를 잊어버렸어요. 어떻게 해야 하나요?',
    icon: 'i-heroicons-key',
    content: '보안을 위해 기존 비밀번호는 조회할 수 없습니다. 교회 최고관리자(Admin)에게 요청하시면 [기초코드 > 헌금자 통합관리]에서 비밀번호를 새로 초기화해 드릴 수 있습니다. 로그인 후 [환경설정 > 내 계정]에서 본인의 비밀번호로 다시 변경해 주세요.'
  }
]

const todayText = computed(() => {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
})

const toggleLargeText = () => {
  isLargeText.value = !isLargeText.value
}

const togglePrintPreview = () => {
  showPrintPreview.value = !showPrintPreview.value
}

const handlePrintQuickGuide = () => {
  const sourceEl = document.getElementById('printable-quick-guide')
  if (!sourceEl) {
    window.print()
    return
  }

  // 다른 페이지(결산보고서/영수증 등)의 전역 @page { size: A4 portrait } 간섭을 차단하기 위해
  // 완전히 독립된 숨김 iframe에서 요약본만 인쇄합니다.
  const iframe = document.createElement('iframe')
  iframe.style.position = 'fixed'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = '0'
  document.body.appendChild(iframe)

  const doc = iframe.contentDocument || iframe.contentWindow?.document
  if (!doc) {
    document.body.removeChild(iframe)
    window.print()
    return
  }

  const churchTitle = `${churchInfo.value?.name || '우리 교회'} 주일 재정 업무 A4 퀵 가이드`

  doc.open()
  doc.write(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <title>${churchTitle}</title>
  <style>
    @page {
      size: auto;
      margin: 12mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      font-family: 'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
      color: #111827;
      background: #ffffff;
      line-height: 1.5;
    }
    .qg-header {
      border-bottom: 2px solid #111827;
      padding-bottom: 10px;
      margin-bottom: 16px;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
    }
    .qg-sub {
      font-size: 11px;
      font-weight: 700;
      color: #4b5563;
    }
    .qg-title {
      font-size: 20px;
      font-weight: 900;
      color: #000000;
      margin-top: 2px;
    }
    .qg-meta {
      text-align: right;
      font-size: 11px;
      font-weight: 700;
      color: #374151;
    }
    .qg-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 14px;
      margin-bottom: 16px;
    }
    .qg-card {
      border: 1px solid #9ca3af;
      border-radius: 6px;
      padding: 14px;
      break-inside: avoid;
    }
    .qg-card h2 {
      font-size: 14px;
      font-weight: 900;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 6px;
      margin-bottom: 10px;
    }
    .qg-card ol, .qg-card ul {
      padding-left: 18px;
      font-size: 12px;
      line-height: 1.65;
    }
    .qg-card li {
      margin-bottom: 6px;
    }
    .qg-footer {
      border-top: 1px solid #d1d5db;
      padding-top: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10.5px;
      color: #4b5563;
    }
  </style>
</head>
<body>
  <div class="qg-header">
    <div>
      <p class="qg-sub">Ledgerrection 교회 재정관리 시스템</p>
      <h1 class="qg-title">${churchTitle}</h1>
    </div>
    <div class="qg-meta">
      <p>${currentFiscalYear.value}년도 회계 기준</p>
      <p>재정부실 비치용 요약본</p>
    </div>
  </div>

  <div class="qg-grid">
    <div class="qg-card">
      <h2>1. 최초 1회 초기 세팅 (관리자)</h2>
      <ol>
        <li><strong>교회 정보·직인 등록</strong>: [환경설정 &gt; 교회 정보]에서 주소, 로고, 직인(도장) 이미지 저장</li>
        <li><strong>통장 등록</strong>: [기초코드 &gt; 자금/통장관리]에서 사용 중인 교회 계좌/현금 등록</li>
        <li><strong>계정과목 확인</strong>: [기초코드 &gt; 계정과목등록]에서 수입/지출 계정 항목 확인</li>
        <li><strong>성도 및 권한 등록</strong>: [기초코드 &gt; 헌금자 통합관리]에서 교인 등록 및 재정 실무자 로그인 권한 부여</li>
      </ol>
    </div>

    <div class="qg-card">
      <h2>2. 매주 주일 반복 업무 (재정 실무자)</h2>
      <ol>
        <li><strong>헌금 입력</strong>: [전표입력] 개별 등록 또는 [전표입력 &gt; 헌금 엑셀 대량 업로드]로 일괄 등록</li>
        <li><strong>지출 입력</strong>: [전표입력 &gt; 새 전표 작성]에서 지출 계정과 활성 통장 선택 후 저장</li>
        <li><strong>전표 목록 점검</strong>: [전표입력 &gt; 전표 목록]에서 금주 입력 건의 날짜·금액·적요 확인</li>
        <li><strong>장부 잔액 대조</strong>: [장부관리 &gt; 원장]에서 통장별 잔액과 실물 통장 잔액 일치 확인</li>
      </ol>
    </div>

    <div class="qg-card">
      <h2>3. 월말 보고서 &amp; 연말 마감</h2>
      <ol>
        <li><strong>결산/시산표 인쇄</strong>: [재무보고서]에서 결산보고서·합계잔액시산표 조회 후 A4 인쇄</li>
        <li><strong>기부금 영수증</strong>: [장부관리 &gt; 기부금영수증]에서 성도 검색 후 교회 직인 포함 인쇄</li>
        <li><strong>연말 장부 마감</strong>: [환경설정 &gt; 장부 마감] 실행 시 이전 전표 잠금 및 차기년도 1/1 전년이월금(90-04) 자동 생성</li>
        <li><strong>정기 엑셀 백업</strong>: [환경설정 &gt; 데이터 백업]에서 전체 전표·성도 명단 엑셀 보관</li>
      </ol>
    </div>

    <div class="qg-card">
      <h2>4. 자주 겪는 문제 해결 (비상 체크)</h2>
      <ul>
        <li><strong>전표 수정/삭제가 안 될 때</strong>: 입력 날짜가 [환경설정 &gt; 장부 마감] 기준일 이전인지 확인</li>
        <li><strong>엑셀 업로드 시 헌금자가 안 맞을 때</strong>: [기초코드 &gt; 헌금자 통합관리]의 등록 이름과 엑셀 이름 일치 여부 확인</li>
        <li><strong>영수증에 직인이 안 찍힐 때</strong>: [환경설정 &gt; 교회 정보]에 직인(도장) 이미지가 등록되어 있는지 확인</li>
        <li><strong>비밀번호를 잊어버렸을 때</strong>: 교회 최고관리자(Admin)에게 비밀번호 초기화 요청</li>
      </ul>
    </div>
  </div>

  <div class="qg-footer">
    <span>※ 상세 안내 및 화면 바로가기는 로그인 후 좌측 메뉴 [사용 가이드]에서 언제든 확인하실 수 있습니다.</span>
    <span>출력일: ${todayText.value}</span>
  </div>
</body>
</html>`)
  doc.close()

  const cleanup = () => {
    if (iframe.parentNode) {
      iframe.parentNode.removeChild(iframe)
    }
  }

  setTimeout(() => {
    iframe.contentWindow?.focus()
    iframe.contentWindow?.print()
    setTimeout(cleanup, 1500)
  }, 150)
}

const goTo = (path: string) => {
  void router.push(path)
}
</script>

<style scoped>
@media print {
  /* 방향(portrait/landscape)을 강제 고정하지 않아 브라우저 인쇄창에서 사용자가 가로/세로 모드를 직접 선택할 수 있도록 함 */
  @page {
    margin: 12mm;
  }

  #printable-quick-guide {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
}
</style>

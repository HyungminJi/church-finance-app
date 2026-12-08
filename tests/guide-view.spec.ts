import { test, expect } from '@playwright/test';

test.describe('사용 가이드 페이지 (/guide)', () => {
  test('사이드바 메뉴 이동 및 기본 UI·탭·미리보기 동작 확인', async ({ page }) => {
    await page.goto('/guide', { waitUntil: 'networkidle', timeout: 60000 });

    // 사이드바 '사용 가이드' 링크 활성화 확인
    const activeMenu = page.getByRole('link', { name: '사용 가이드', exact: true });
    await expect(activeMenu).toBeVisible({ timeout: 15000 });
    await expect(activeMenu).toHaveClass(/text-brand-blue/);

    // 핵심 제목 및 A4 인쇄 버튼 노출 확인
    await expect(page.getByText('처음이셔도 걱정 마세요! 순서대로 따라 하시면 됩니다.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'A4 퀵 가이드 인쇄' })).toBeVisible();

    // 캡처 가이드 이미지 및 크게 보기 모달 동작 확인
    const firstGuideImg = page.locator('img[src="/images/guide/entries-list.png"]');
    await expect(firstGuideImg).toBeVisible();
    const modalGuideImg = page.locator('img[src="/images/guide/entries-create-modal.png"]');
    await expect(modalGuideImg).toBeVisible();
    await page.getByRole('button', { name: '크게 보기', exact: true }).first().click();
    await expect(page.getByRole('button', { name: '닫기', exact: true })).toBeVisible();
    await page.getByRole('button', { name: '닫기', exact: true }).click();

    // 권한별 탭 전환 (교회 관리자 탭 클릭)
    await page.getByRole('tab', { name: /교회 관리자/ }).click();
    await expect(page.getByText('최초 1회 초기 세팅 체크리스트')).toBeVisible();
    await expect(page.locator('img[src="/images/guide/settings-church.png"]')).toBeVisible();

    // A4 요약본 미리보기 토글 확인
    await page.getByRole('button', { name: 'A4 요약본 미리보기' }).click();
    await expect(page.getByText('재정부실 PC 옆에 출력해 붙여두기 좋은 A4 1장 요약본입니다.')).toBeVisible();

    // 글자 크게 보기 토글 확인
    await page.getByRole('button', { name: '글자 크게 보기' }).click();
    await expect(page.getByRole('button', { name: '보통 글씨로 보기' })).toBeVisible();
  });
});

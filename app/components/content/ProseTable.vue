<template>
  <!-- 마크다운 표를 감싸서 좁은 화면에서는 표 안에서만 가로 스크롤이 생기게 한다 -->
  <div class="table-wrap">
    <table>
      <slot />
    </table>
  </div>
</template>

// 하운의 하루 영단어 — Service Worker
// 새 단어나 오디오를 배포할 때는 아래 SW_VERSION만 올리면 오래된 캐시가 자동 정리되고 새 버전이 받아집니다.
// localStorage의 학습 기록(w_*)은 서비스워커가 건드리지 않습니다.

const SW_VERSION = "v13";
const CACHE_NAME = "haun-vocab-" + SW_VERSION;

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./audio/d1_cozy.mp3",
  "./audio/d1_cozy_ex.mp3",
  "./audio/d1_figure_out.mp3",
  "./audio/d1_figure_out_ex.mp3",
  "./audio/d1_mess_up.mp3",
  "./audio/d1_mess_up_ex.mp3",
  "./audio/d1_stain.mp3",
  "./audio/d1_stain_ex.mp3",
  "./audio/d1_worth_it.mp3",
  "./audio/d1_worth_it_ex.mp3",
  "./audio/d2_decide.mp3",
  "./audio/d2_decide_ex.mp3",
  "./audio/d2_handle.mp3",
  "./audio/d2_handle_ex.mp3",
  "./audio/d2_notice.mp3",
  "./audio/d2_notice_ex.mp3",
  "./audio/d2_recommend.mp3",
  "./audio/d2_recommend_ex.mp3",
  "./audio/d2_remind.mp3",
  "./audio/d2_remind_ex.mp3",
  "./audio/d3_annoying.mp3",
  "./audio/d3_annoying_ex.mp3",
  "./audio/d3_awkward.mp3",
  "./audio/d3_awkward_ex.mp3",
  "./audio/d3_exhausted.mp3",
  "./audio/d3_exhausted_ex.mp3",
  "./audio/d3_picky.mp3",
  "./audio/d3_picky_ex.mp3",
  "./audio/d3_relieved.mp3",
  "./audio/d3_relieved_ex.mp3",
  "./audio/d4_cancel.mp3",
  "./audio/d4_cancel_ex.mp3",
  "./audio/d4_depends.mp3",
  "./audio/d4_depends_ex.mp3",
  "./audio/d4_make_sense.mp3",
  "./audio/d4_make_sense_ex.mp3",
  "./audio/d4_prefer.mp3",
  "./audio/d4_prefer_ex.mp3",
  "./audio/d4_rush.mp3",
  "./audio/d4_rush_ex.mp3",
  "./audio/d5_craving.mp3",
  "./audio/d5_craving_ex.mp3",
  "./audio/d5_freezing.mp3",
  "./audio/d5_freezing_ex.mp3",
  "./audio/d5_schedule.mp3",
  "./audio/d5_schedule_ex.mp3",
  "./audio/d5_afford.mp3",
  "./audio/d5_afford_ex.mp3",
  "./audio/d5_obvious.mp3",
  "./audio/d5_obvious_ex.mp3",
  "./audio/d5_skip.mp3",
  "./audio/d5_skip_ex.mp3",
  "./audio/d5_grateful.mp3",
  "./audio/d5_grateful_ex.mp3",
  "./audio/d5_probably.mp3",
  "./audio/d5_probably_ex.mp3",
  "./audio/d5_fix.mp3",
  "./audio/d5_fix_ex.mp3",
  "./audio/d5_pick_up.mp3",
  "./audio/d5_pick_up_ex.mp3",
  "./audio/d6_slippery.mp3",
  "./audio/d6_slippery_ex.mp3",
  "./audio/d6_lazy.mp3",
  "./audio/d6_lazy_ex.mp3",
  "./audio/d6_spoiler.mp3",
  "./audio/d6_spoiler_ex.mp3",
  "./audio/d6_ending.mp3",
  "./audio/d6_ending_ex.mp3",
  "./audio/d6_stay_in.mp3",
  "./audio/d6_stay_in_ex.mp3",
  "./audio/d6_blanket.mp3",
  "./audio/d6_blanket_ex.mp3",
  "./audio/d6_borrow.mp3",
  "./audio/d6_borrow_ex.mp3",
  "./audio/d6_quiet.mp3",
  "./audio/d6_quiet_ex.mp3",
  "./audio/d6_guess.mp3",
  "./audio/d6_guess_ex.mp3",
  "./audio/d6_look_forward.mp3",
  "./audio/d6_look_forward_ex.mp3",
  "./audio/d7_commute.mp3",
  "./audio/d7_commute_ex.mp3",
  "./audio/d7_drowsy.mp3",
  "./audio/d7_drowsy_ex.mp3",
  "./audio/d7_bundle_up.mp3",
  "./audio/d7_bundle_up_ex.mp3",
  "./audio/d7_leftover.mp3",
  "./audio/d7_leftover_ex.mp3",
  "./audio/d7_errand.mp3",
  "./audio/d7_errand_ex.mp3",
  "./audio/d7_wrap_up.mp3",
  "./audio/d7_wrap_up_ex.mp3",
  "./audio/d7_deserve.mp3",
  "./audio/d7_deserve_ex.mp3",
  "./audio/d7_cheer_up.mp3",
  "./audio/d7_cheer_up_ex.mp3",
  "./audio/d7_proud.mp3",
  "./audio/d7_proud_ex.mp3",
  "./audio/d7_habit.mp3",
  "./audio/d7_habit_ex.mp3",
  "./audio/d8_sore.mp3",
  "./audio/d8_sore_ex.mp3",
  "./audio/d8_rest.mp3",
  "./audio/d8_rest_ex.mp3",
  "./audio/d8_fever.mp3",
  "./audio/d8_fever_ex.mp3",
  "./audio/d8_nap.mp3",
  "./audio/d8_nap_ex.mp3",
  "./audio/d8_recover.mp3",
  "./audio/d8_recover_ex.mp3",
  "./audio/d8_chilly.mp3",
  "./audio/d8_chilly_ex.mp3",
  "./audio/d8_sip.mp3",
  "./audio/d8_sip_ex.mp3",
  "./audio/d8_overdo.mp3",
  "./audio/d8_overdo_ex.mp3",
  "./audio/d8_feel_better.mp3",
  "./audio/d8_feel_better_ex.mp3",
  "./audio/d8_take_easy.mp3",
  "./audio/d8_take_easy_ex.mp3",
  "./audio/d9_handover.mp3",
  "./audio/d9_handover_ex.mp3",
  "./audio/d9_mute.mp3",
  "./audio/d9_mute_ex.mp3",
  "./audio/d9_ring.mp3",
  "./audio/d9_ring_ex.mp3",
  "./audio/d9_silently.mp3",
  "./audio/d9_silently_ex.mp3",
  "./audio/d9_turn_off.mp3",
  "./audio/d9_turn_off_ex.mp3",
  "./audio/d9_sleep_in.mp3",
  "./audio/d9_sleep_in_ex.mp3",
  "./audio/d9_catch_up.mp3",
  "./audio/d9_catch_up_ex.mp3",
  "./audio/d9_fresh.mp3",
  "./audio/d9_fresh_ex.mp3",
  "./audio/d9_countdown.mp3",
  "./audio/d9_countdown_ex.mp3",
  "./audio/d9_goal.mp3",
  "./audio/d9_goal_ex.mp3",
  "./audio/d10_wish.mp3",
  "./audio/d10_wish_ex.mp3",
  "./audio/d10_toast.mp3",
  "./audio/d10_toast_ex.mp3",
  "./audio/d10_celebrate.mp3",
  "./audio/d10_celebrate_ex.mp3",
  "./audio/d10_treat.mp3",
  "./audio/d10_treat_ex.mp3",
  "./audio/d10_resolution.mp3",
  "./audio/d10_resolution_ex.mp3",
  "./audio/d10_keep_up.mp3",
  "./audio/d10_keep_up_ex.mp3",
  "./audio/d10_look_back.mp3",
  "./audio/d10_look_back_ex.mp3",
  "./audio/d10_let_go.mp3",
  "./audio/d10_let_go_ex.mp3",
  "./audio/d10_start_over.mp3",
  "./audio/d10_start_over_ex.mp3",
  "./audio/d10_bright.mp3",
  "./audio/d10_bright_ex.mp3",
 "./audio/d11_icy.mp3",
 "./audio/d11_icy_ex.mp3",
 "./audio/d11_thaw.mp3",
 "./audio/d11_thaw_ex.mp3",
 "./audio/d11_crisp.mp3",
 "./audio/d11_crisp_ex.mp3",
 "./audio/d11_sunrise.mp3",
 "./audio/d11_sunrise_ex.mp3",
 "./audio/d11_snack.mp3",
 "./audio/d11_snack_ex.mp3",
 "./audio/d11_recharge.mp3",
 "./audio/d11_recharge_ex.mp3",
 "./audio/d11_stick_to.mp3",
 "./audio/d11_stick_to_ex.mp3",
 "./audio/d11_little_by_little.mp3",
 "./audio/d11_little_by_little_ex.mp3",
 "./audio/d11_count_on.mp3",
 "./audio/d11_count_on_ex.mp3",
 "./audio/d11_lucky.mp3",
 "./audio/d11_lucky_ex.mp3",
 "./audio/d12_binge.mp3",
 "./audio/d12_binge_ex.mp3",
 "./audio/d12_takeout.mp3",
 "./audio/d12_takeout_ex.mp3",
 "./audio/d12_parking.mp3",
 "./audio/d12_parking_ex.mp3",
 "./audio/d12_line.mp3",
 "./audio/d12_line_ex.mp3",
 "./audio/d12_letdown.mp3",
 "./audio/d12_letdown_ex.mp3",
 "./audio/d12_chill.mp3",
 "./audio/d12_chill_ex.mp3",
 "./audio/d12_starving.mp3",
 "./audio/d12_starving_ex.mp3",
 "./audio/d12_share.mp3",
 "./audio/d12_share_ex.mp3",
 "./audio/d12_unwind.mp3",
 "./audio/d12_unwind_ex.mp3",
 "./audio/d12_day_off.mp3",
 "./audio/d12_day_off_ex.mp3"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(ASSETS.map(async url => {
      try {
        await cache.add(new Request(url, { cache: "reload" }));
      } catch (e) {
        // one missing file must not break the whole install
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(k => k.indexOf("haun-vocab-") === 0 && k !== CACHE_NAME)
        .map(k => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // Page navigation: always ask the network (bypass the browser HTTP cache, which GitHub Pages
  // keeps for 10 minutes), so a new SW_VERSION reaches the page right away. Fall back to the
  // cached page when offline.
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: "no-store" });
        const cache = await caches.open(CACHE_NAME);
        cache.put("./index.html", fresh.clone()).catch(() => {});
        return fresh;
      } catch (e) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Everything else (audio, icons, manifest): cache first, then network
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) cache.put(req, fresh.clone()).catch(() => {});
      return fresh;
    } catch (e) {
      return (await cache.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});

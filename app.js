/* 유튜브 주소 그대로 붙여넣으면 됩니다. 줄을 늘리면 영상이 늘어납니다. */
/* 전부 리센느 공식 채널(RESCENE) 업로드 영상이고, 외부 재생 허용을 확인했습니다. (2026-12 기준) */
const videos = [
  /* 공식 MV */
  {url:"https://www.youtube.com/watch?v=uDYy2UyO1X4", memo:"YoYo — 리센느의 첫 장면, 내 99%의 첫 줄"},
  {url:"https://www.youtube.com/watch?v=zpSejlkSXLA", memo:"UhUh — 망설이던 마음이 고개를 끄덕였어"},
  {url:"https://www.youtube.com/watch?v=h0xUtrb_JBc", memo:"Glow Up — 오늘의 나도 조금씩 빛나는 중"},
  {url:"https://www.youtube.com/watch?v=9XttLI0oH0I", memo:"LOVE ATTACK — 웃음이 먼저 쳐들어오는 날"},
  {url:"https://www.youtube.com/watch?v=ZbO9PBdFRdc", memo:"Deja Vu — 몇 번을 봐도 처음처럼 설레"},
  {url:"https://www.youtube.com/watch?v=QNXeGm-Wkms", memo:"New World — 리센느가 열어준 새로운 하루"},
  {url:"https://www.youtube.com/watch?v=MC6-82GRK5I", memo:"Bloom — 시들던 마음에도 꽃이 피었어"},
  {url:"https://www.youtube.com/watch?v=ByX8EZq8500", memo:"Heart Drop — 심장이 다시 뛰는 소리"},
  {url:"https://www.youtube.com/watch?v=B8JJ8RNM-60", memo:"Pinball — 튀어 오르는 건 이제 내 하루"},
  {url:"https://www.youtube.com/watch?v=rsZwrTNklos", memo:"Runaway — 이제는 어둠에서 도망쳐, 빛 쪽으로"},
  {url:"https://www.youtube.com/watch?v=pey3E47eSc8", memo:"With — 혼자가 아니라, 리센느와 함께"},
  /* 퍼포먼스 · 버스킹 */
  {url:"https://www.youtube.com/watch?v=bhgNiT3qQgU", memo:"YoYo (Performance) — 다섯 사람의 발걸음에 내 심장도 맞춰 뛰어"},
  {url:"https://www.youtube.com/watch?v=Wm1vxMk5YTY", memo:"UhUh (Performance) — 보고 있으면 몸이 먼저 살아나"},
  {url:"https://www.youtube.com/watch?v=WQuoPINWLU8", memo:"Glow Up (Performance) — 빛나는 건 무대만이 아니야"},
  {url:"https://www.youtube.com/watch?v=QN7V87Hzmr8", memo:"YoYo (Studio Busking) — 가까이서 듣는 목소리, 오늘 밤의 손잡이"},
  {url:"https://www.youtube.com/watch?v=dvX4jNqqlS4", memo:"UhUh (Studio Busking) — 작은 방에서도 무대는 열린다"},
  {url:"https://www.youtube.com/watch?v=bnhoSYv7ehY", memo:"UhUh (한강 버스킹) — 강바람까지 같이 살아 있는 장면"},
  {url:"https://www.youtube.com/watch?v=638f3ttCR20", memo:"Heart Drop (Performance) — 떨어진 마음을 다시 주워 올린 무대"},
  {url:"https://www.youtube.com/watch?v=lmuyh52fwGc", memo:"Heart Drop (Dance Practice) — 연습실의 땀도, 나를 살리는 장면"},
  {url:"https://www.youtube.com/watch?v=UUvDItkBMMY", memo:"Heart Drop (lip bomb 쇼케이스) — 첫 무대의 설렘을 같이"},

  /* 시상식 · 음악방송 (방송사·언론사 공식 채널, 외부 재생 허용 확인) */
  {url:"https://www.youtube.com/watch?v=XW0jCabK8vU", memo:"2026 MAMA — With + LOVE ATTACK, 첫 MAMA 무대. 살아 있어서 이걸 봤어"},
  {url:"https://www.youtube.com/watch?v=FzC51U9aB4s", memo:"2026 MAMA — With (MAMA Ver.) 혼자가 아니라, 함께"},
  {url:"https://www.youtube.com/watch?v=Nja097GTVXE", memo:"2026 MAMA — LOVE ATTACK (MAMA Ver.) 교세라돔보다 큰 내 마음"},
  {url:"https://www.youtube.com/watch?v=biFqFHsuFEo", memo:"2026 MAMA ALL MOMENTS — 리센느의 하루를 통째로"},
  {url:"https://www.youtube.com/watch?v=8Sd_3DlQV3A", memo:"2026 MAMA 레드카펫 — 빛나는 길 위의 다섯 사람"},
  {url:"https://www.youtube.com/watch?v=TJibb13--l8", memo:"AAA 2026 Full Stage — 2관왕의 밤, 내 99%가 무대 위에"},
  {url:"https://www.youtube.com/watch?v=W_tC1JDOlRc", memo:"Heart Drop 쇼케이스 무대 (4K) — 다시 뛰는 심장 소리"},
  {url:"https://www.youtube.com/watch?v=Yxb6ZCxac9o", memo:"Heart Drop 릴레이댄스 — 한 명씩 이어지는 빛"},
  {url:"https://www.youtube.com/watch?v=OIKX2NgbKLw", memo:"Heart Drop @ 뮤직뱅크 251107 — 금요일 밤의 선물"},
  {url:"https://www.youtube.com/watch?v=Glm_e_ZopdQ", memo:"Heart Drop @ 뮤직뱅크 251121 — 몇 번을 봐도 또 보고 싶어"},
  {url:"https://www.youtube.com/watch?v=iw8L05s0L2k", memo:"Heart Drop @ 쇼챔피언 251119 — 오늘의 챔피언은 버텨낸 나"},
  {url:"https://www.youtube.com/watch?v=oY_DaS06dlo", memo:"Heart Drop (오픈 캔버스 Off Shot) — 무대 밖의 웃음도 좋아"},

  /* 공식 채널 최신 업로드 100개 (쇼츠·비하인드·챌린지 포함) */
  {url:"https://www.youtube.com/watch?v=whb-pGl6IB4", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #KIMCHAEWON 선배님 — 오늘도 웃을 이유 하나 추가"},
  {url:"https://www.youtube.com/watch?v=TrUHLIy1nN4", memo:"다음 주가 크리스마스라고? — 이 장면 보려고 살아 있길 잘했어"},
  {url:"https://www.youtube.com/watch?v=ATkhLzmAyLw", memo:"#방찬 #창빈 선배님에게 빠져들지 Do you? — 1%였던 하루가 또 1% 채워졌어"},
  {url:"https://www.youtube.com/watch?v=SZNMOOR6khY", memo:"LOVE 🫶 — 보고 있으면 숨이 편해져"},
  {url:"https://www.youtube.com/watch?v=wnMQkmE-vtk", memo:"One more dance — 내일도 이런 장면이 기다려"},
  {url:"https://www.youtube.com/watch?v=NQoQ8pE5irY", memo:"똑바로 말해 어디야 🤨 — 웃음은 전염된다, 나한테까지"},
  {url:"https://www.youtube.com/watch?v=o3UKcFIL27s", memo:"#유이 님에게 빠져들지 Do you? — 살아 있으니까 볼 수 있는 장면"},
  {url:"https://www.youtube.com/watch?v=lnoilhv6kTE", memo:"오랜만에 까나리즈🤍🩵💜 — 오늘 밤은 이걸로 충분해"},
  {url:"https://www.youtube.com/watch?v=frEVKgU4EHg", memo:"Which one — 다음 영상도 같이 보자"},
  {url:"https://www.youtube.com/watch?v=R04wVKEFu_I", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #나연 선배님 — 이 1분이 오늘의 나를 붙잡았어"},
  {url:"https://www.youtube.com/watch?v=PmuWOo5T_TI", memo:"멋진 막내들 😎🕺 — 혼자가 아니야, 다섯 사람이 웃고 있어"},
  {url:"https://www.youtube.com/watch?v=hPJZIP1EqGA", memo:"#유나 선배님과 LOVE ATTACK 💘 — 작은 행복도 행복이야"},
  {url:"https://www.youtube.com/watch?v=58SBYuq6wng", memo:"엔딩요정만큼 탐나는 썸네일요정 | ‘With’, ‘백화요란’ 음악방송 Behind — 오늘 하루, 여기서 쉬어 가자"},
  {url:"https://www.youtube.com/watch?v=A70Yepo5zik", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #TAEHYUN 선배님 — 리센느가 웃으면 나도 산다"},
  {url:"https://www.youtube.com/watch?v=cX3eRXa0hlU", memo:"잡아먹을지도 몰라요 — 다음 장면이 궁금해졌다는 건, 살고 싶다는 뜻"},
  {url:"https://www.youtube.com/watch?v=3A3PWhhcskQ", memo:"#채령 선배님에게 빠져들지 Do you? — 좋아하는 게 있다는 건 대단한 일이야"},
  {url:"https://www.youtube.com/watch?v=nZODjoaUW3Y", memo:"메라디오🍀☀️ — 오늘도 99% 충전 중"},
  {url:"https://www.youtube.com/watch?v=KDNx-drjXfs", memo:"천송이가 랩을 한다 쏭쏭쏭 — 따라 웃어도 돼"},
  {url:"https://www.youtube.com/watch?v=Kf0VZlp7Mg4", memo:"같이 한번 해볼래 — 이런 날들이 모여 내 인생이 된다"},
  {url:"https://www.youtube.com/watch?v=7fEpAXQTJQU", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ 나니와단시 선배님 — 내일의 나에게 남겨 두는 선물"},
  {url:"https://www.youtube.com/watch?v=4dwVI_fg3AM", memo:"고양이 귀여워하는 중 — 이 장면 보려고 살아 있길 잘했어"},
  {url:"https://www.youtube.com/watch?v=hwnNIMlVd7M", memo:"2026 AAA 🏆🖤 — 1%였던 하루가 또 1% 채워졌어"},
  {url:"https://www.youtube.com/watch?v=YocR9Jw20n8", memo:"나만 믿어 — 보고 있으면 숨이 편해져"},
  {url:"https://www.youtube.com/watch?v=LE9uSfzVJp8", memo:"‘PULSE’ Showcase Behind — 내일도 이런 장면이 기다려"},
  {url:"https://www.youtube.com/watch?v=4Ldam_klmr0", memo:"냠냠 — 웃음은 전염된다, 나한테까지"},
  {url:"https://www.youtube.com/watch?v=bwwaV0vdYKs", memo:"🩶🫶🩶 — 살아 있으니까 볼 수 있는 장면"},
  {url:"https://www.youtube.com/watch?v=1q7Z_Y1x8hs", memo:"😉🫦 — 오늘 밤은 이걸로 충분해"},
  {url:"https://www.youtube.com/watch?v=-glMdOcqLEo", memo:"'백화요란(Inside Out)' Recording Behind — 다음 영상도 같이 보자"},
  {url:"https://www.youtube.com/watch?v=Yk6qAZnJjMk", memo:"make a wish 🎂😎 — 이 1분이 오늘의 나를 붙잡았어"},
  {url:"https://www.youtube.com/watch?v=yEljrN2x5iM", memo:"HAPPY BIRTHDAY TO MINAMI 🎂💙 — 혼자가 아니야, 다섯 사람이 웃고 있어"},
  {url:"https://www.youtube.com/watch?v=8mPNjs6M_9o", memo:"도가니탕 좋아해? — 작은 행복도 행복이야"},
  {url:"https://www.youtube.com/watch?v=ckEm_y-72ew", memo:"10대 마지막 생일 🎂💜 — 오늘 하루, 여기서 쉬어 가자"},
  {url:"https://www.youtube.com/watch?v=Mpo3ewHttyQ", memo:"HAPPY BIRTHDAY TO ZENA 🎂💜 — 리센느가 웃으면 나도 산다"},
  {url:"https://www.youtube.com/watch?v=N7hYj8c8XiU", memo:"06즈 둘이 ✌️ — 다음 장면이 궁금해졌다는 건, 살고 싶다는 뜻"},
  {url:"https://www.youtube.com/watch?v=YFc7d_J1uvI", memo:"리모와 MZ즈 🖤❤️ — 좋아하는 게 있다는 건 대단한 일이야"},
  {url:"https://www.youtube.com/watch?v=C3CS5PcpJgE", memo:"#엄지 선배님에게 빠져들지 Do you? — 오늘도 99% 충전 중"},
  {url:"https://www.youtube.com/watch?v=r7_e9D30BNI", memo:"🖤센둥이들🖤 — 따라 웃어도 돼"},
  {url:"https://www.youtube.com/watch?v=iocqXX77eb0", memo:"'With' Recording Behind — 이런 날들이 모여 내 인생이 된다"},
  {url:"https://www.youtube.com/watch?v=VDIGT03SjV4", memo:"🤍 — 내일의 나에게 남겨 두는 선물"},
  {url:"https://www.youtube.com/watch?v=rBzWnqIa4pg", memo:"I LOVE YOU 🎶💓 — 오늘도 웃을 이유 하나 추가"},
  {url:"https://www.youtube.com/watch?v=AmmKvOae4CE", memo:"#LEO, #ANXIN 님에게 빠져들지 Do you? — 이 장면 보려고 살아 있길 잘했어"},
  {url:"https://www.youtube.com/watch?v=H2imHSvYzbQ", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #엄지 선배님 — 1%였던 하루가 또 1% 채워졌어"},
  {url:"https://www.youtube.com/watch?v=J2Z4ygM0naI", memo:"#바다 님에게 빠져들지 Do you? — 보고 있으면 숨이 편해져"},
  {url:"https://www.youtube.com/watch?v=TUYyp3RMPGA", memo:"2026 MAMA 🏆❤️ — 내일도 이런 장면이 기다려"},
  {url:"https://www.youtube.com/watch?v=UbWJPh1gEz0", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #산 선배님 — 웃음은 전염된다, 나한테까지"},
  {url:"https://www.youtube.com/watch?v=uimf1XEv_Ow", memo:"더 활짝 피어나 🌺ㅣ‘PULSE’ Dance Practice Behind — 살아 있으니까 볼 수 있는 장면"},
  {url:"https://www.youtube.com/watch?v=LmQgbEkJe_g", memo:"Love 💔 — 오늘 밤은 이걸로 충분해"},
  {url:"https://www.youtube.com/watch?v=FwgX5NirbZc", memo:"#장용훈 님에게 빠져들지 Do you? — 다음 영상도 같이 보자"},
  {url:"https://www.youtube.com/watch?v=cN0Rm_p0Lcs", memo:"🐱🐾 — 이 1분이 오늘의 나를 붙잡았어"},
  {url:"https://www.youtube.com/watch?v=DNup-qPMO58", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #최유정 선배님 — 혼자가 아니야, 다섯 사람이 웃고 있어"},
  {url:"https://www.youtube.com/watch?v=Zjl9BmhdEfE", memo:"#루이 #하루 님에게 빠져들지 Do you? — 작은 행복도 행복이야"},
  {url:"https://www.youtube.com/watch?v=qdksE7qutqg", memo:"#규현 님에게 빠져들지 Do you? — 오늘 하루, 여기서 쉬어 가자"},
  {url:"https://www.youtube.com/watch?v=w9WpX-ZCG4I", memo:"#우영 선배님에게 빠져들지 Do you? — 리센느가 웃으면 나도 산다"},
  {url:"https://www.youtube.com/watch?v=9ZncqjlOTZY", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #혜연 선배님 — 다음 장면이 궁금해졌다는 건, 살고 싶다는 뜻"},
  {url:"https://www.youtube.com/watch?v=DbOcwO0cdqg", memo:"2027 SEASON'S GREETINGS Behind — 좋아하는 게 있다는 건 대단한 일이야"},
  {url:"https://www.youtube.com/watch?v=wT-7We1qmaQ", memo:"Kiss you 🤭👉👈 — 오늘도 99% 충전 중"},
  {url:"https://www.youtube.com/watch?v=vIP7mUzD-wU", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #도희 님 — 따라 웃어도 돼"},
  {url:"https://www.youtube.com/watch?v=SHkvZbsZiN8", memo:"MMA 2026 🏆💚 — 이런 날들이 모여 내 인생이 된다"},
  {url:"https://www.youtube.com/watch?v=1BtPuLvMxz4", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #전소영 님 — 내일의 나에게 남겨 두는 선물"},
  {url:"https://www.youtube.com/watch?v=WVYtWUGGZBU", memo:"베스트프렌드 이름 대기 🤭💗 — 오늘도 웃을 이유 하나 추가"},
  {url:"https://www.youtube.com/watch?v=mHGsC6tFG_4", memo:"#샤오쥔 선배님에게 빠져들지 Do you? — 이 장면 보려고 살아 있길 잘했어"},
  {url:"https://www.youtube.com/watch?v=kJaEoI-5nfE", memo:"👯‍♀️ — 1%였던 하루가 또 1% 채워졌어"},
  {url:"https://www.youtube.com/watch?v=aKGrpYghEY4", memo:"❤️💙🤍✨ — 보고 있으면 숨이 편해져"},
  {url:"https://www.youtube.com/watch?v=WgFMNPr9-C4", memo:"빠져들지 Do you? — 내일도 이런 장면이 기다려"},
  {url:"https://www.youtube.com/watch?v=R6FaDmyBCK8", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #한유진 님 — 웃음은 전염된다, 나한테까지"},
  {url:"https://www.youtube.com/watch?v=zgX-au56vcA", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #RENKI #AKITO 님 — 살아 있으니까 볼 수 있는 장면"},
  {url:"https://www.youtube.com/watch?v=Wjs0JtTnlHY", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #안태규 님 — 오늘 밤은 이걸로 충분해"},
  {url:"https://www.youtube.com/watch?v=T_gjoo1qKBU", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #최현석 선배님 — 다음 영상도 같이 보자"},
  {url:"https://www.youtube.com/watch?v=Swo1MWFnK1c", memo:"Yeah I'm blooming like a flower, flower — 이 1분이 오늘의 나를 붙잡았어"},
  {url:"https://www.youtube.com/watch?v=ZZqAlMwMPMg", memo:"백화요란 그 파트 — 혼자가 아니야, 다섯 사람이 웃고 있어"},
  {url:"https://www.youtube.com/watch?v=9wSxuOLpGXc", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #YoungK 선배님 — 작은 행복도 행복이야"},
  {url:"https://www.youtube.com/watch?v=85TuH4Jqu4s", memo:"인사이드 아웃 ✨ — 오늘 하루, 여기서 쉬어 가자"},
  {url:"https://www.youtube.com/watch?v=9sVO6OY1_84", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #박건욱 선배님 — 리센느가 웃으면 나도 산다"},
  {url:"https://www.youtube.com/watch?v=b-9smM2N5sk", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #서희 님 — 다음 장면이 궁금해졌다는 건, 살고 싶다는 뜻"},
  {url:"https://www.youtube.com/watch?v=ZZJHE7xBDJQ", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #은석 선배님 — 좋아하는 게 있다는 건 대단한 일이야"},
  {url:"https://www.youtube.com/watch?v=kOmL4DDTEYw", memo:"얍 — 오늘도 99% 충전 중"},
  {url:"https://www.youtube.com/watch?v=TL5LSvvgjDw", memo:"나를 부르는 echo🔊 ꒰ 𝐖𝐢𝐭𝐡 ꒱ #리리 님 — 따라 웃어도 돼"},
  {url:"https://www.youtube.com/watch?v=eDinqteZYUM", memo:"Dancing Queen 👑 — 이런 날들이 모여 내 인생이 된다"},
  {url:"https://www.youtube.com/watch?v=aTfIJqiYBiI", memo:"Pretty — 내일의 나에게 남겨 두는 선물"},
  {url:"https://www.youtube.com/watch?v=NNsr12BBiE0", memo:"😘😘 — 오늘도 웃을 이유 하나 추가"},
  {url:"https://www.youtube.com/watch?v=_eji6lKLAu0", memo:"🩶 — 이 장면 보려고 살아 있길 잘했어"},
  {url:"https://www.youtube.com/watch?v=vwyG-5iVXaw", memo:"😚🖤 — 1%였던 하루가 또 1% 채워졌어"},
  {url:"https://www.youtube.com/watch?v=3XMFZbIkVqw", memo:"Stop — 보고 있으면 숨이 편해져"},
  {url:"https://www.youtube.com/watch?v=T7JNQkdLTiI", memo:"리마인 우리 안아🫂ㅣ'With' MV Behind — 내일도 이런 장면이 기다려"},
  {url:"https://www.youtube.com/watch?v=IrcrSlCCkGo", memo:"우리 연주 어때? — 웃음은 전염된다, 나한테까지"},
  {url:"https://www.youtube.com/watch?v=nf0cE5ByIiY", memo:"˚｡⋆୨୧˚.˚ — 살아 있으니까 볼 수 있는 장면"},
  {url:"https://www.youtube.com/watch?v=A5PB2NXHkzY", memo:"볼링장 미나미 🎳💙 — 오늘 밤은 이걸로 충분해"},
  {url:"https://www.youtube.com/watch?v=WDGxa5Vez5U", memo:"리마인 🫵💖 — 다음 영상도 같이 보자"},
  {url:"https://www.youtube.com/watch?v=ydZG-_FdrxI", memo:"With 까엉 🤎 — 이 1분이 오늘의 나를 붙잡았어"},
  {url:"https://www.youtube.com/watch?v=0olI9n7KozQ", memo:"러닝온 러닝온 러닝온 유우우우우🏃‍♀️ㅣ ‘PULSE’ Jacket Photoshoot Behind — 혼자가 아니야, 다섯 사람이 웃고 있어"},
  {url:"https://www.youtube.com/watch?v=GG1QgSloUkU", memo:"손댄스 막내즈 ver. 🤍🖤 — 작은 행복도 행복이야"},
  {url:"https://www.youtube.com/watch?v=xpaOFvA4K1g", memo:"손댄스 언니즈 ver. 🖤 — 오늘 하루, 여기서 쉬어 가자"},
  {url:"https://www.youtube.com/watch?v=2-PnDIvhIzc", memo:"'With' MV Reaction — 리센느가 웃으면 나도 산다"},
  {url:"https://www.youtube.com/watch?v=1BC-953eVP4", memo:"4th Mini Album [PULSE] SHOWCASE LIVE — 다음 장면이 궁금해졌다는 건, 살고 싶다는 뜻"},
  {url:"https://www.youtube.com/watch?v=_ldpW3AQWWA", memo:"'With' Official MV #2 — 좋아하는 게 있다는 건 대단한 일이야"},
  {url:"https://www.youtube.com/watch?v=4wB0AyS4KSc", memo:"'With' Official MV #1 — 오늘도 99% 충전 중"},
  {url:"https://www.youtube.com/watch?v=cLtl2aFq_6M", memo:"'With' 응원법 (Fanchant Guide) — 따라 웃어도 돼"},
  {url:"https://www.youtube.com/watch?v=cL_B5W4gBRU", memo:"'백화요란(Inside Out)' 응원법 (Fanchant Guide) — 이런 날들이 모여 내 인생이 된다"},
  {url:"https://www.youtube.com/watch?v=kRY9NYgnXLM", memo:"With 🤍 — 내일의 나에게 남겨 두는 선물"}
];

/* 저장 키는 바꾸지 않았습니다. 바꾸면 지금까지 쌓인 하루 기록과 일기가 사라집니다. */
const DAYS_KEY = "svae-days";
const GUEST_KEY = "svae-guest-notes";
const BOOK_START = "2026-02-06";
const BOOK_DAYS = 21;
const YT_HOSTS = new Set([
  "youtube.com","www.youtube.com","m.youtube.com","music.youtube.com",
  "youtu.be","www.youtu.be",
  "youtube-nocookie.com","www.youtube-nocookie.com"
]);
const YT_ID = /^[a-zA-Z0-9_-]{11}$/;
const YT_LIST = /^[a-zA-Z0-9_-]+$/;

/* words.txt가 있으면 그 내용이 이 목록을 덮어씁니다. */
let WORDS = [
  "1%였던 내가, 오늘은 99%야.",
  "리센느 덕분에 내일이 기다려져.",
  "다음 무대까지, 다음 장면까지.",
  "오늘도 노래 한 곡만큼 웃었어.",
  "살기 좋다. 리센느가 있어서.",
  "또 보자, 다음 장면에서."
];
let currentIndex = -1;
let starStyle;
let commentTimer = null;
let commentIdx = 0;

function parseWords(text){
  return String(text).split(/\n/).map(s => s.trim()).filter(s => s && !s.startsWith("#"));
}

function setWords(list){
  if(!list.length) return;
  WORDS = list;
  commentIdx = Math.floor(Math.random() * WORDS.length);
}

fetch("words.txt").then(r => {
  if(!r.ok) throw new Error(r.status);
  return r.text();
}).then(t => setWords(parseWords(t))).catch(() => {});

function todayKey(){
  const d = new Date();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const day = String(d.getDate()).padStart(2,"0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function stayToday(){
  let days = [];
  try{ days = JSON.parse(localStorage.getItem(DAYS_KEY) || "[]"); }
  catch(e){ days = []; }
  if(!Array.isArray(days)) days = [];
  const t = todayKey();
  if(!days.includes(t)) days.push(t);
  days.sort();
  try{ localStorage.setItem(DAYS_KEY, JSON.stringify(days)); }
  catch(e){}
  return days;
}

function renderDays(days){
  const n = days.length;
  const mark = document.getElementById("dayMark");
  const dots = document.getElementById("dayDots");
  if(n <= 1){
    mark.textContent = "";
    dots.hidden = true;
    return;
  }
  mark.textContent = `리센느와 함께한 ${n}번째 장면입니다.`;
  dots.hidden = false;
  dots.replaceChildren();
  const show = Math.min(n, 24);
  for(let i=0;i<show;i++){
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dots.appendChild(dot);
  }
}

function hashStr(s){
  let h = 2166136261;
  for(let i=0;i<s.length;i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function notesForDay(key){
  const h = hashStr(key + ":svae-book");
  const count = (h % 2) + 1;
  const seen = new Set();
  const out = [];
  for(let i=0;i<count;i++){
    let idx = (h + i * 97) % WORDS.length;
    if(seen.has(idx)) idx = (idx + 1) % WORDS.length;
    seen.add(idx);
    const mins = 7 * 60 + ((h >>> (i * 7)) % (16 * 60));
    const hh = Math.floor(mins / 60);
    const mm = mins % 60;
    out.push({
      when: `${key.slice(0,4)}.${key.slice(5,7)}.${key.slice(8,10)}  ${String(hh).padStart(2,"0")}:${String(mm).padStart(2,"0")}`,
      text: WORDS[idx],
      today: key === todayKey()
    });
  }
  out.sort((a,b) => a.when < b.when ? 1 : -1);
  return out;
}

function buildBook(){
  const today = todayKey();
  const [ty,tm,td] = today.split("-").map(Number);
  const end = new Date(ty, tm-1, td);
  const [sy,sm,sd] = BOOK_START.split("-").map(Number);
  const start = new Date(sy, sm-1, sd);
  let from = new Date(end);
  from.setDate(from.getDate() - (BOOK_DAYS - 1));
  if(from < start) from = start;
  const items = [];
  for(let d = new Date(end); d >= from; d.setDate(d.getDate()-1)){
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    items.push(...notesForDay(key));
  }
  return items;
}

function renderBook(){
  const box = document.getElementById("guestList");
  box.replaceChildren();
  const add = (n, mine) => {
    const art = document.createElement("article");
    art.className = "guest-item" + (n.today || mine ? " today" : "");
    const time = document.createElement("time");
    time.textContent = n.when;
    const p = document.createElement("p");
    p.textContent = n.text;
    art.appendChild(time);
    art.appendChild(p);
    box.appendChild(art);
  };
  loadGuests().forEach(n => add(n, true));
  buildBook().forEach(n => add(n, false));
}

function loadGuests(){
  try{
    const a = JSON.parse(localStorage.getItem(GUEST_KEY) || "[]");
    if(!Array.isArray(a)) return [];
    return a.filter(n => n && typeof n.text === "string").map(n => ({
      text: n.text.slice(0, 80),
      day: String(n.day || ""),
      when: String(n.when || "")
    }));
  }catch(e){ return []; }
}

function saveGuests(list){
  try{ localStorage.setItem(GUEST_KEY, JSON.stringify(list.slice(0, 200))); }
  catch(e){}
}

function normBad(s){
  return String(s).toLowerCase().replace(/[\s._*\-·'"“”]/g,"");
}

function isBlocked(text){
  const n = normBad(text);
  const bad = [
    "시발","씨발","씨팔","시팔","ㅆㅂ","ㅅㅂ","tlqkf","tlqkf",
    "병신","븅신","지랄","wlfkf","qudtls","좆","좇","ㅈ같",
    "꺼져","닥쳐","개새","개소리","미친놈","미친년",
    "니애미","느금마","염병","존나","졸라",
    "fuck","shit","bitch","asshole",
    "죽어라","뒤져","자살해","같이죽","함께죽"
  ];
  return bad.some(w => n.includes(normBad(w)));
}

function hasLink(s){
  return /https?:\/\/|www\.|\.com\b|\.kr\b|bit\.ly/i.test(s);
}

function nowStamp(){
  const d = new Date();
  return todayKey().replace(/-/g,".") + "  " +
    String(d.getHours()).padStart(2,"0") + ":" +
    String(d.getMinutes()).padStart(2,"0");
}

function submitGuest(e){
  e.preventDefault();
  const hint = document.getElementById("guestHint");
  const body = document.getElementById("guestBody").value.trim();
  hint.textContent = "";
  if(body.length < 2){ hint.textContent = "조금 더 적어 주세요."; return; }
  if(isBlocked(body)){ hint.textContent = "그런 말은 남길 수 없어요."; return; }
  if(hasLink(body)){ hint.textContent = "주소는 남길 수 없어요."; return; }
  const all = loadGuests();
  const today = todayKey();
  if(all.filter(x => x.day === today).length >= 2){
    hint.textContent = "오늘의 장면은 두 줄이면 충분해요.";
    return;
  }
  if(all.some(x => x.text === body)){ hint.textContent = "같은 말이 이미 있어요."; return; }
  all.unshift({text: body.slice(0, 80), day: today, when: nowStamp()});
  saveGuests(all);
  document.getElementById("guestBody").value = "";
  renderBook();
}

function parseYoutube(input){
  const raw = String(input || "").trim();
  const out = {id:"", list:""};
  if(!raw) return out;
  if(YT_ID.test(raw)){
    out.id = raw;
    return out;
  }
  try{
    const u = new URL(raw);
    if(u.protocol !== "https:" && u.protocol !== "http:") return out;
    if(!YT_HOSTS.has(u.hostname.toLowerCase())) return out;
    const list = u.searchParams.get("list") || "";
    if(YT_LIST.test(list)) out.list = list;
    if(YT_ID.test(u.searchParams.get("v") || "")) out.id = u.searchParams.get("v");
    else {
      const parts = u.pathname.split("/").filter(Boolean);
      const host = u.hostname.replace(/^www\./,"").toLowerCase();
      if(host === "youtu.be" && YT_ID.test(parts[0] || "")) out.id = parts[0];
      else if(parts[0]==="embed" && YT_ID.test(parts[1] || "")) out.id = parts[1];
      else if((parts[0]==="shorts" || parts[0]==="live") && YT_ID.test(parts[1] || "")) out.id = parts[1];
    }
  }catch(e){}
  return out;
}

function pickRandom(){
  let i;
  do{
    i = Math.floor(Math.random()*videos.length);
  }while(i === currentIndex && videos.length > 1);
  currentIndex = i;
  return videos[i];
}

function play(v){
  const p = parseYoutube(v.url || v.id);
  const q = new URLSearchParams({autoplay:"1", rel:"0", modestbranding:"1"});
  let path = "";
  if(p.id){
    path = p.id;
    if(p.list) q.set("list", p.list);
  }else if(p.list){
    path = "videoseries";
    q.set("list", p.list);
  }else return;
  const src = new URL("https://www.youtube-nocookie.com/embed/" + encodeURIComponent(path));
  q.forEach((val, key) => src.searchParams.set(key, val));
  document.getElementById("videoPlayer").src = src.toString();
  document.getElementById("videoMemo").textContent = v.memo || "";
}

function syncScreenA11y(){
  const guestOn = document.getElementById("guestScreen").classList.contains("on");
  ["mainScreen","videoScreen","guestScreen"].forEach(id => {
    const el = document.getElementById(id);
    const on = el.classList.contains("on");
    const active = id === "guestScreen" ? on : on && !guestOn;
    el.inert = !active;
    if(active) el.removeAttribute("aria-hidden");
    else el.setAttribute("aria-hidden", "true");
  });
}

function hideScreens(){
  document.getElementById("mainScreen").classList.remove("on");
  document.getElementById("videoScreen").classList.remove("on");
  document.getElementById("guestScreen").classList.remove("on");
  syncScreenA11y();
}

function spawnComment(){
  const box = document.getElementById("floatComments");
  if(!box || !WORDS.length) return;
  const el = document.createElement("p");
  el.className = "float-comment";
  el.textContent = WORDS[commentIdx % WORDS.length];
  if(commentIdx % 2 === 0){
    el.style.left = (2 + Math.random()*14) + "%";
  }else{
    el.style.left = "auto";
    el.style.right = (2 + Math.random()*14) + "%";
    el.style.textAlign = "right";
  }
  el.style.bottom = (2 + Math.random()*22) + "%";
  el.style.fontSize = (0.68 + Math.random()*0.7).toFixed(2) + "rem";
  el.style.letterSpacing = ((Math.random()*0.12) - 0.03).toFixed(3) + "em";
  el.style.fontWeight = Math.random() < 0.25 ? "500" : "400";
  el.style.animationDuration = (10 + Math.random()*4) + "s";
  commentIdx++;
  box.appendChild(el);
  setTimeout(() => el.remove(), 16000);
}

function startSideComments(){
  stopSideComments();
  const mobile = window.innerWidth < 640;
  spawnComment();
  if(!mobile) spawnComment();
  commentTimer = setInterval(() => {
    spawnComment();
    if(!mobile) spawnComment();
  }, mobile ? 1500 : 900);
}

function stopSideComments(){
  clearInterval(commentTimer);
  commentTimer = null;
  const box = document.getElementById("floatComments");
  if(box) box.replaceChildren();
}

function showVideo(){
  hideScreens();
  document.getElementById("videoScreen").classList.add("on");
  syncScreenA11y();
  play(pickRandom());
  startSideComments();
  document.getElementById("videoBack").focus();
}

function nextVideo(){
  play(pickRandom());
}

function showGuest(){
  document.getElementById("guestScreen").classList.add("on");
  syncScreenA11y();
  renderBook();
  document.getElementById("guestBody").focus();
}

function hideGuest(){
  document.getElementById("guestScreen").classList.remove("on");
  syncScreenA11y();
  document.getElementById("moonBtn").focus();
}

function toggleGuest(){
  if(document.getElementById("guestScreen").classList.contains("on")) hideGuest();
  else showGuest();
}

function showMain(){
  stopSideComments();
  hideScreens();
  document.getElementById("mainScreen").classList.add("on");
  syncScreenA11y();
  document.getElementById("videoPlayer").removeAttribute("src");
  document.getElementById("nextBtn").focus();
}

function layerShadows(count, size){
  const w = Math.max(window.innerWidth, 320);
  let s = "";
  for(let i=0;i<count;i++){
    // 셋 중 하나는 분홍빛 별
    const g = Math.random() < 0.33 ? 190 : 255;
    s += `${Math.random()*w}px ${Math.random()*2000}px 0 ${Math.random()*size}px rgba(255,${g},${g === 255 ? 255 : 220},${0.35+Math.random()*0.65}),`;
  }
  return s.slice(0,-1);
}

function createStars(){
  if(starStyle) starStyle.remove();
  starStyle = document.createElement("style");
  const a = layerShadows(140, 1.2);
  const b = layerShadows(90, 1.8);
  const c = layerShadows(50, 2.4);
  starStyle.textContent =
    `#stars-a,#stars-a:after{box-shadow:${a};}` +
    `#stars-b,#stars-b:after{box-shadow:${b};}` +
    `#stars-c,#stars-c:after{box-shadow:${c};}`;
  document.head.appendChild(starStyle);
}

function shootOnce(){
  const el = document.getElementById("shoot");
  el.classList.remove("go");
  el.style.top = (8 + Math.random()*36) + "%";
  el.style.left = (5 + Math.random()*60) + "%";
  void el.offsetWidth;
  el.classList.add("go");
}

createStars();
window.addEventListener("resize", createStars);

const days = stayToday();
renderDays(days);
syncScreenA11y();

requestAnimationFrame(() => {
  document.getElementById("letter").classList.add("letter-ready");
});

const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const later = quiet ? 0 : 8200;
setTimeout(() => document.getElementById("nextBtn").classList.add("show"), later);
if(days.length > 1){
  setTimeout(() => document.getElementById("dayMark").classList.add("show"), quiet ? 0 : 9000);
}
setTimeout(() => {
  document.getElementById("sign").classList.add("show");
}, quiet ? 0 : 10400);

if(!quiet){
  setTimeout(shootOnce, 3500);
  setInterval(shootOnce, 14000);
}

document.getElementById("nextBtn").addEventListener("click", showVideo);
document.getElementById("videoBack").addEventListener("click", showMain);
document.getElementById("nextVideoBtn").addEventListener("click", nextVideo);
document.getElementById("guestBack").addEventListener("click", hideGuest);
document.getElementById("moonBtn").addEventListener("click", toggleGuest);
document.getElementById("guestForm").addEventListener("submit", submitGuest);
document.addEventListener("keydown", e => {
  if(e.key === "Escape" && document.getElementById("guestScreen").classList.contains("on")){
    e.preventDefault();
    hideGuest();
  }
});

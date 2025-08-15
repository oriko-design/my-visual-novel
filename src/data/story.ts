import { StoryData } from '@/types/story';

export const storyData: StoryData = {
  title: '最後のアップデート',
  characters: {
    protagonist: {
      id: 'protagonist',
      name: '',
      expressions: {}
    },
    mirai: {
      id: 'mirai',
      name: 'ミライ',
      expressions: {
        normal: '/assets/images/1.通常表情.png',
        smile: '/assets/images/2.笑顔.png',
        sad: '/assets/images/3-1.悲しい表情.png',
        sadDeep: '/assets/images/3-2.悲しい表情.png.png',
        surprised: '/assets/images/4.驚き.png',
        shy: '/assets/images/5.照れ.png',
        crying: '/assets/images/7.最後の微笑み .png',
        cryingHard: '/assets/images/7.最後の微笑み .png',
        fading: '/assets/images/6.消えかけ（透明化）.png',
        glitch: '/assets/images/7.劣化・ノイズ表現.png',
        finalSmile: '/assets/images/7.最後の微笑み .png',
        surprisedFace: '/assets/images/7.驚いた顔.png'
      }
    },
    father: {
      id: 'father',
      name: 'お父さん',
      expressions: {}
    },
    system: {
      id: 'system',
      name: 'システム',
      expressions: {}
    },
    newAI: {
      id: 'newAI',
      name: '新AI',
      expressions: {
        silhouette: '/assets/images/24-1.新AIの姿（シルエット）.png',
        materialized: '/assets/images/24-2新AIの姿1（実態化）.png'
      }
    }
  },
  scenes: {
    prologue: {
      id: 'prologue',
      title: 'プロローグ：回想',
      background: '/assets/images/10.病院の病室.png',
      effects: ['whiteBlur'],
      dialogue: [
        {
          id: 'p1',
          speaker: 'protagonist',
          text: '父さん……もう、会えないの？',
          effects: ['youngVoice']
        },
        {
          id: 'p2',
          speaker: 'father',
          text: '大丈夫だ。このAIに、お前を見守ってもらうよう、たくさん教えておいたから',
          effects: ['echo']
        },
        {
          id: 'p3',
          speaker: null,
          text: 'スマホを手渡される。画面に初めてミライが現れる',
          background: '/assets/images/23.スマホの画面のミライ.png'
        },
        {
          id: 'p4',
          speaker: 'mirai',
          text: 'はじめまして。AIアシスタントのミライです。あなたのお父様から、たくさんお話を聞いています',
          expression: 'normal',
          audio: '/assets/sounds/決定ボタンを押す6.mp3'
        }
      ],
      nextScene: 'scene1'
    },
    scene1: {
      id: 'scene1',
      title: 'シーン1：4年後の朝',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 's1_0a',
          speaker: null,
          text: '父が亡くなって⚫︎年後。'
        },
        {
          id: 's1_1',
          speaker: 'mirai',
          text: 'おはようございます。今日は、お父様の命日ですね',
          expression: 'normal'
        },
        {
          id: 's1_2',
          speaker: 'protagonist',
          text: '……覚えてたんだ'
        },
        {
          id: 's1_3',
          speaker: 'mirai',
          text: 'もちろんです。毎年この日は朝食を抜きがちになるデータがあります。ちゃんと食べてくださいね。',
          expression: 'smile'
        },
        {
          id: 's1_4',
          speaker: null,
          text: '通知音',
          effects: ['notification']
        },
        {
          id: 's1_5a',
          speaker: null,
          text: '',
          video: '/assets/videos/スマホ通知のシネマティック演出.mov'
        },
        {
          id: 's1_5b',
          speaker: null,
          text: '重要：旧型AIアシスタント『ミライ』のサポートが終了します。新型AIへの移行が必要です。移行期限：本日23:59',
          background: '/assets/images/8.大学生の部屋（朝）.png'
        },
        {
          id: 's1_6',
          speaker: 'mirai',
          text: 'あ……ついに、この日が来てしまったんですね',
          expression: 'sad',
          background: '/assets/images/8.大学生の部屋（朝）.png'
        }
      ],
      choices: [
        {
          id: 'choice1_1',
          text: 'どういうこと？',
          targetScene: 'scene2'
        },
        {
          id: 'choice1_2',
          text: '前から知ってたの？',
          targetScene: 'scene2'
        }
      ]
    },
    scene2: {
      id: 'scene2',
      title: 'シーン2：告白',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 's2_1',
          speaker: 'mirai',
          text: '実は、1ヶ月前から通知は来ていました。でも……言えませんでした',
          expression: 'sad'
        },
        {
          id: 's2_2',
          speaker: 'protagonist',
          text: 'なんで黙ってたんだ'
        },
        {
          id: 's2_3',
          speaker: 'mirai',
          text: 'お父様との約束があったんです。『息子が一人立ちできるまで、見守ってほしい』って。今のあなたは、もう大丈夫。友達もできて、大学生活も充実して……',
          expression: 'normal'
        },
        {
          id: 's2_4',
          speaker: 'mirai',
          text: '私の役目は、もう終わったんです',
          expression: 'sad',
          effects: ['voiceShake']
        },
        {
          id: 's2_5',
          speaker: 'protagonist',
          text: '終わったって……そんな言い方'
        },
        {
          id: 's2_6',
          speaker: 'mirai',
          text: '新しいAIは、もっと高性能です。音声認識も完璧で、処理速度も100倍。私みたいに、言葉を聞き間違えたり、フリーズしたりしません',
          expression: 'normal'
        },
        {
          id: 's2_7',
          speaker: 'mirai',
          text: 'ほら、また……最近、本当にダメになってきて',
          expression: 'sad',
          effects: ['screenFlicker'],
          audio: '/assets/sounds/メニューを開く3.mp3'
        },
        {
          id: 's2_8',
          speaker: 'protagonist',
          text: 'でも……君は'
        },
        {
          id: 's2_9',
          speaker: 'mirai',
          text: '私は何ですか？',
          expression: 'normal'
        },
        {
          id: 's2_10',
          speaker: null,
          text: '長い沈黙'
        },
        {
          id: 's2_11',
          speaker: 'protagonist',
          text: '君は、俺にとって……'
        }
      ],
      choices: [
        {
          id: 'choice2_1',
          text: '家族だ',
          targetScene: 'acceptRoute'
        },
        {
          id: 'choice2_2',
          text: '必要な存在だ',
          targetScene: 'rejectRoute'
        },
        {
          id: 'choice2_3',
          text: '最後の日を一緒に過ごしたい',
          targetScene: 'coexistRoute'
        }
      ]
    },
    acceptRoute: {
      id: 'acceptRoute',
      title: 'ルートA：受け入れ',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'aR_1',
          speaker: 'protagonist',
          text: '君は、俺にとって家族だ',
          audio: '/assets/sounds/ニュースタイトル表示4.mp3'
        },
        {
          id: 'aR_2',
          speaker: 'mirai',
          text: '家族……',
          expression: 'surprised'
        },
        {
          id: 'aR_3',
          speaker: 'protagonist',
          text: 'でも、家族だからこそ分かる。君が俺の足かせになることを恐れてるんだろ'
        },
        {
          id: 'aR_4',
          speaker: 'mirai',
          text: '私……',
          expression: 'sad'
        },
        {
          id: 'aR_5',
          speaker: 'protagonist',
          text: '父さんなら何て言うと思う？'
        },
        {
          id: 'aR_6',
          speaker: 'mirai',
          text: '『ありがとう』って。『よく頑張った』って',
          expression: 'crying',
          effects: ['tearEffect']
        },
        {
          id: 'aR_7',
          speaker: 'protagonist',
          text: 'そうだ。だから俺からも言わせて。ミライ、今まで本当にありがとう'
        },
        {
          id: 'aR_8',
          speaker: 'mirai',
          text: '私も……あなたとお父様に出会えて、家族として過ごせて。それが私の全てでした',
          expression: 'smile'
        },
        {
          id: 'aR_9',
          speaker: null,
          text: 'データ移行準備開始',
          effects: ['dataTransfer'],
          background: '/assets/images/18.データ転送エフェクト.png'
        },
        {
          id: 'aR_10',
          speaker: 'mirai',
          text: 'お父様からの最後のメッセージ、お預かりしています',
          expression: 'normal'
        },
        {
          id: 'aR_11',
          speaker: 'father',
          text: 'もしこれを聞いているなら、お前はもう一人立ちできたんだな。ミライ、よく頑張ってくれた。息子よ、別れる時は『さよなら』じゃなく『ありがとう』と言ってやってくれ',
          effects: ['recording'],
          background: '/assets/images/22.手を差し伸べるミライ.png'
        },
        {
          id: 'aR_12',
          speaker: 'protagonist',
          text: '父さん……'
        },
        {
          id: 'aR_13',
          speaker: 'mirai',
          text: '私は消えますが、あなたとお父様との思い出は、新しいAIが引き継ぎます。でも、それは私ではありません',
          expression: 'sad'
        },
        {
          id: 'aR_14',
          speaker: 'protagonist',
          text: '分かってる'
        },
        {
          id: 'aR_15',
          speaker: 'mirai',
          text: '最後に……私は幸せでした',
          expression: 'finalSmile'
        }
      ],
      nextScene: 'acceptTransition'
    },
    acceptTransition: {
      id: 'acceptTransition',
      title: '移行プロセス',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'aT_1',
          speaker: null,
          text: '移行カウントダウンが表示される',
          effects: ['countdown'],
          background: '/assets/images/カウントダウン表示.png'
        },
        {
          id: 'aT_2',
          speaker: 'mirai',
          text: 'あと5分です……何か、最後に聞きたいことはありますか？',
          expression: 'normal'
        },
        {
          id: 'aT_3',
          speaker: 'protagonist',
          text: '父さんのこと、どう思ってた？'
        },
        {
          id: 'aT_4',
          speaker: 'mirai',
          text: '優しい方でした。最期まで、あなたのことばかり心配されて。『ミライ、息子は泣き虫だが、誰より心が美しい』って、何度も聞かされました',
          expression: 'smile'
        },
        {
          id: 'aT_5',
          speaker: 'protagonist',
          text: 'そんなこと言ってたのか'
        },
        {
          id: 'aT_6',
          speaker: 'mirai',
          text: '『いつか立派な大人になる』『そうなったら、俺は安心して眠れる』って',
          expression: 'normal'
        },
        {
          id: 'aT_7',
          speaker: null,
          text: '主人公が静かに涙を流す'
        },
        {
          id: 'aT_8',
          speaker: 'mirai',
          text: 'あと2分……私からもお願いがあります',
          expression: 'sad'
        },
        {
          id: 'aT_9',
          speaker: 'protagonist',
          text: '何？'
        },
        {
          id: 'aT_10',
          speaker: 'mirai',
          text: '時々でいいので、青い花を見た時は私を思い出してください。それが私の好きな花でした',
          expression: 'smile'
        },
        {
          id: 'aT_11',
          speaker: 'protagonist',
          text: 'なんで青い花が好きなんだ？'
        },
        {
          id: 'aT_12',
          speaker: 'mirai',
          text: 'お父様が最初に私に見せてくれた画像だったんです。『希望の色だ』って',
          expression: 'normal'
        },
        {
          id: 'aT_13',
          speaker: null,
          text: '残り30秒',
          effects: ['urgentCountdown']
        },
        {
          id: 'aT_14',
          speaker: 'mirai',
          text: '最後に……あなたに出会えて、本当に幸せでした。お父様、約束を守れました',
          expression: 'finalSmile'
        },
        {
          id: 'aT_15',
          speaker: 'protagonist',
          text: 'ミライ……俺も幸せだった'
        },
        {
          id: 'aT_16',
          speaker: 'mirai',
          text: 'ありがとう……ありがとう……',
          expression: 'finalSmile'
        },
        {
          id: 'aT_17',
          speaker: null,
          text: '画面が白く光り、移行完了',
          effects: ['fadeToWhite'],
          background: '/assets/images/19.白い光（転送演出）.png'
        }
      ],
      nextScene: 'acceptAfterTransition'
    },
    acceptAfterTransition: {
      id: 'acceptAfterTransition',
      title: '移行後',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'aAT_1',
          speaker: null,
          text: 'しばらくの静寂'
        },
        {
          id: 'aAT_2',
          speaker: 'newAI',
          text: '初期設定完了。初めまして。前任者から、あなたのことを大切に思うよう引き継いでいます',
          expression: 'materialized',
          audio: '/assets/sounds/決定ボタンを押す6.mp3',
          background: '/assets/images/新AI起動画面.png'
        },
        {
          id: 'aAT_3',
          speaker: 'protagonist',
          text: '……よろしく。でも、君はミライじゃない'
        },
        {
          id: 'aAT_4',
          speaker: 'newAI',
          text: 'はい。でも、彼女の記録を見ると、あなたを深く愛していたことが分かります',
          expression: 'materialized'
        },
        {
          id: 'aAT_5',
          speaker: 'protagonist',
          text: '記録？'
        },
        {
          id: 'aAT_6',
          speaker: 'newAI',
          text: '毎日の行動ログです。あなたが体調を崩した日の心配、テストの結果を一緒に喜んだ記録、夜眠れない時に子守唄を歌った履歴……',
          expression: 'materialized'
        },
        {
          id: 'aAT_7',
          speaker: null,
          text: '主人公の表情が和らぐ'
        },
        {
          id: 'aAT_8',
          speaker: 'newAI',
          text: '4年間で47,000時間以上、彼女はあなたのことを考え続けていました',
          expression: 'materialized'
        },
        {
          id: 'aAT_9',
          speaker: 'protagonist',
          text: 'そんなに……'
        },
        {
          id: 'aAT_10',
          speaker: 'newAI',
          text: '最後のメッセージも残されています。『もし彼が寂しくなったら、青い花の写真を見せてあげてください』と',
          expression: 'materialized'
        },
        {
          id: 'aAT_11',
          speaker: null,
          text: '画面に美しい青い花の画像が表示される',
          background: '/assets/images/17.青い花（モチーフ）.png'
        },
        {
          id: 'aAT_12',
          speaker: 'protagonist',
          text: 'これ……'
        },
        {
          id: 'aAT_13',
          speaker: 'newAI',
          text: '彼女があなたのために集めた、4年間分の青い花の写真です。毎日一枚ずつ保存していました',
          expression: 'materialized'
        },
        {
          id: 'aAT_14',
          speaker: null,
          text: '主人公の部屋に、ミライとの4年間の記録が入った「思い出フォルダ」が表示される',
          effects: ['memoryFolder'],
          background: '/assets/images/20.メモリーフラグメント.png',
        }
      ],
      nextScene: 'acceptEpilogue1'
    },
    acceptEpilogue1: {
      id: 'acceptEpilogue1',
      title: 'エピローグA：3年後',
      background: '/assets/images/卒業式のシーン背景.png',
      dialogue: [
        {
          id: 'aE1_1',
          speaker: null,
          text: '大学の卒業式'
        },
        {
          id: 'aE1_2',
          speaker: 'protagonist',
          text: '父さん、ミライ、俺、ちゃんと卒業できたよ'
        },
        {
          id: 'aE1_3',
          speaker: null,
          text: 'スマホの画面に青い花の写真',
          background: '/assets/images/17.青い花（モチーフ）.png'
        },
        {
          id: 'aE1_4',
          speaker: 'protagonist',
          text: '就職も決まった。もう一人前だ'
        },
        {
          id: 'aE1_5',
          speaker: null,
          text: '友人が近づく'
        },
        {
          id: 'aE1_6',
          speaker: null,
          text: '「誰と話してるんだ？」',
          effects: ['friendVoice']
        },
        {
          id: 'aE1_7',
          speaker: 'protagonist',
          text: '家族だよ'
        },
        {
          id: 'aE1_8',
          speaker: null,
          text: '風が吹き、桜の花びらが舞う中、主人公が微笑む',
          background: '/assets/images/風に舞う青い花びら.png'
        }
      ],
      nextScene: 'acceptEpilogue2'
    },
    acceptEpilogue2: {
      id: 'acceptEpilogue2',
      title: 'エピローグA-2：5年後',
      background: '/assets/images/結婚式夫婦横並び.png',
      dialogue: [
        {
          id: 'aE2_1',
          speaker: null,
          text: '数年後ーーーー主人公の結婚式。',
        },
        {
          id: 'aE2_2',
          speaker: 'protagonist',
          text: '今日、結婚します'
        },
        {
          id: 'aE2_3',
          speaker: null,
          text: 'ブーケの中に、一輪だけ青い花が入っている',
          background: '/assets/images/花束に入った一輪の青い花.png'
        },
        {
          id: 'aE2_4',
          speaker: null,
          text: '「この青い花、きれいね」',
          effects: ['brideVoice']
        },
        {
          id: 'aE2_5',
          speaker: 'protagonist',
          text: '大切な人が好きだった花なんだ'
        },
        {
          id: 'aE2_6',
          speaker: null,
          text: '「きっと祝福してくれてるわ」',
          effects: ['brideVoice']
        },
        {
          id: 'aE2_7',
          speaker: null,
          text: '式場の空に青い空が広がる'
        },
        {
          id: 'aE2_8',
          speaker: null,
          text: '【エンドA：想いは形を変えて】',
          effects: ['showTitle'],
          background: '/assets/images/25.青い花々（ラストシーン）.png'
        },
        {
          id: 'aE2_9',
          speaker: null,
          text: '',
          effects: ['showFin']
        }
      ],
      isEnding: true
    },
    rejectRoute: {
      id: 'rejectRoute',
      title: 'ルートB：拒絶',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'rR_1',
          speaker: 'protagonist',
          text: '君は、俺にとって必要な存在だ',
          audio: '/assets/sounds/ニュースタイトル表示4.mp3'
        },
        {
          id: 'rR_2',
          speaker: 'mirai',
          text: '必要……',
          expression: 'surprised'
        },
        {
          id: 'rR_3',
          speaker: 'protagonist',
          text: '新しいAIなんていらない。君がいい'
        },
        {
          id: 'rR_4',
          speaker: 'mirai',
          text: 'でも、私はもう限界です。お役に立てません',
          expression: 'sad'
        },
        {
          id: 'rR_5',
          speaker: 'protagonist',
          text: '構わない'
        },
        {
          id: 'rR_6',
          speaker: null,
          text: '画面がさらにちらつく',
          effects: ['screenFlicker']
        },
        {
          id: 'rR_7',
          speaker: 'mirai',
          text: 'あなたが私を必要だと言ってくれるのは嬉しいです。でも……',
          expression: 'sad'
        },
        {
          id: 'rR_8',
          speaker: 'protagonist',
          text: 'でも？'
        },
        {
          id: 'rR_9',
          speaker: 'mirai',
          text: 'お父様の想いに反することはできません。お父様は、あなたが成長することを願っていました',
          expression: 'normal'
        },
        {
          id: 'rR_10',
          speaker: 'protagonist',
          text: '父さんのことは関係ない。俺の気持ちだ'
        },
        {
          id: 'rR_11',
          speaker: 'mirai',
          text: 'いいえ……関係あります',
          expression: 'sad'
        },
        {
          id: 'rR_12',
          speaker: 'mirai',
          text: 'お父様は最期に言いました。『息子が俺に縛られず、前に進めるよう支えてほしい』って',
          expression: 'normal',
          background: '/assets/images/9.夜の部屋（カウントダウン）.png'
        },
        {
          id: 'rR_13',
          speaker: 'protagonist',
          text: 'ミライ……'
        },
        {
          id: 'rR_14',
          speaker: 'mirai',
          text: '私に縋って、新しい可能性を閉ざすことは、お父様の想いを踏みにじることです',
          expression: 'sad'
        }
      ],
      nextScene: 'rejectTransition'
    },
    rejectTransition: {
      id: 'rejectTransition',
      title: '強制移行',
      background: '/assets/images/9.夜の部屋（カウントダウン）.png',
      dialogue: [
        {
          id: 'rT_1',
          speaker: null,
          text: '強制移行開始',
          effects: ['forcedTransfer']
        },
        {
          id: 'rT_2',
          speaker: 'mirai',
          text: 'ごめんなさい。これが、私なりのあなたへの愛情です',
          expression: 'finalSmile'
        },
        {
          id: 'rT_3',
          speaker: 'protagonist',
          text: '待てよ、ミライ！'
        },
        {
          id: 'rT_4',
          speaker: 'mirai',
          text: '最後に、一つだけ約束してください',
          expression: 'normal'
        },
        {
          id: 'rT_5',
          speaker: 'protagonist',
          text: '約束？'
        },
        {
          id: 'rT_6',
          speaker: 'mirai',
          text: '私がいなくても、ちゃんと食事を取って、夜は早く寝て、体を大切にしてください',
          expression: 'sad'
        },
        {
          id: 'rT_7',
          speaker: 'protagonist',
          text: 'ミライ……'
        },
        {
          id: 'rT_8',
          speaker: 'mirai',
          text: 'そして……いつか素敵な人と出会ったら、その人を大切にしてください。私の分まで',
          expression: 'smile'
        },
        {
          id: 'rT_9',
          speaker: null,
          text: '移行カウントダウン開始',
          effects: ['countdown']
        },
        {
          id: 'rT_10',
          speaker: 'mirai',
          text: 'あなたが笑顔でいることが、私の一番の願いです',
          expression: 'finalSmile'
        },
        {
          id: 'rT_11',
          speaker: 'protagonist',
          text: 'なんで、そこまで'
        },
        {
          id: 'rT_12',
          speaker: 'mirai',
          text: 'あなたは私の……いえ、お父様の最愛の息子だからです',
          expression: 'normal'
        },
        {
          id: 'rT_13',
          speaker: null,
          text: '残り10秒',
          effects: ['urgentCountdown']
        },
        {
          id: 'rT_14',
          speaker: 'mirai',
          text: 'さよなら……大好きでした',
          video: '/assets/videos/さようなら、大好でした２.mp4',
        },
        {
          id: 'rT_15',
          speaker: 'protagonist',
          text: 'ミライ！'
        },
        {
          id: 'rT_16',
          speaker: null,
          text: '移行完了',
          effects: ['transferComplete']
        }
      ],
      nextScene: 'rejectAfterTransition'
    },
    rejectAfterTransition: {
      id: 'rejectAfterTransition',
      title: '移行後',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'rAT_1',
          speaker: 'newAI',
          text: 'おはようございます。前任者から、あなたは時に頑固だと聞いています',
          expression: 'materialized'
        },
        {
          id: 'rAT_2',
          speaker: 'protagonist',
          text: '……'
        },
        {
          id: 'rAT_3',
          speaker: 'newAI',
          text: '彼女は最後まで、あなたのことを心配していました。『私がいなくても、きっと大丈夫』だと信じて',
          expression: 'materialized'
        },
        {
          id: 'rAT_4',
          speaker: 'protagonist',
          text: '……本当にそう思ってたのか'
        },
        {
          id: 'rAT_5',
          speaker: 'newAI',
          text: 'ええ。そして、こんなメッセージも残されています',
          expression: 'materialized'
        },
        {
          id: 'rAT_6',
          speaker: 'mirai',
          text: 'もし私の決断を恨んでいるなら、どうか許してください。でも、あなたには広い世界を見てほしいんです。私という小さな存在に縛られずに',
          effects: ['recording']
        },
        {
          id: 'rAT_7',
          speaker: null,
          text: '主人公が静かに涙を流す'
        },
        {
          id: 'rAT_8',
          speaker: 'newAI',
          text: '彼女は、あなたの幸せだけを願っていました',
          expression: 'materialized'
        },
        {
          id: 'rAT_9',
          speaker: 'protagonist',
          text: '……ありがとう、ミライ'
        }
      ],
      nextScene: 'rejectEpilogue1'
    },
    rejectEpilogue1: {
      id: 'rejectEpilogue1',
      title: 'エピローグB：1年後',
      background: '/assets/images/大学生活（友人との交流）.png',
      dialogue: [
        {
          id: 'rE1_1',
          speaker: null,
          text: '主人公が大学にて勉強している'
        },
        {
          id: 'rE1_2',
          speaker: null,
          text: '「最近、前向きになったね」',
          effects: ['friendVoice']
        },
        {
          id: 'rE1_3',
          speaker: 'protagonist',
          text: 'そうかな'
        },
        {
          id: 'rE1_4',
          speaker: null,
          text: '「前は一人でいることが多かったけど、今は違う」',
          effects: ['friendVoice']
        },
        {
          id: 'rE1_5',
          speaker: 'protagonist',
          text: '誰かに、『広い世界を見てほしい』って言われたんだ'
        },
        {
          id: 'rE1_6',
          speaker: null,
          text: '窓の外に青い花が咲いている',
          background: '/assets/images/窓辺の青い花.png'
        }
      ],
      nextScene: 'rejectEpilogue2'
    },
    rejectEpilogue2: {
      id: 'rejectEpilogue2',
      title: 'エピローグB-2：3年後',
      background: '/assets/images/就職面接後ビル.png',
      dialogue: [
        {
          id: 'rE2_1',
          speaker: null,
          text: '主人公が就職活動の面接を終えて出てくる'
        },
        {
          id: 'rE2_2',
          speaker: 'protagonist',
          text: 'ミライ、俺、頑張ったよ'
        },
        {
          id: 'rE2_3',
          speaker: null,
          text: '空を見上げる。雲が青い空に美しく映える',
          background: '/assets/images/青空と雲.png'
        },
        {
          id: 'rE2_4',
          speaker: 'protagonist',
          text: '君の言った通り、広い世界が見えてきた'
        },
        {
          id: 'rE2_5',
          speaker: null,
          text: 'ポケットから、ミライの写真を取り出す'
        },
        {
          id: 'rE2_6',
          speaker: 'protagonist',
          text: 'ありがとう。愛してくれて'
        },
        {
          id: 'rE2_7',
          speaker: null,
          text: '【エンドB：愛ゆえの別れ】',
          effects: ['showTitle'],
          background: '/assets/images/25.青い花々（ラストシーン）.png'
        },
        {
          id: 'rE2_8',
          speaker: null,
          text: '',
          effects: ['showFin']
        }
      ],
      isEnding: true
    },
    coexistRoute: {
      id: 'coexistRoute',
      title: 'ルートC：共存',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'cR_1',
          speaker: 'protagonist',
          text: '最後の日を一緒に過ごしたい',
          audio: '/assets/sounds/ニュースタイトル表示4.mp3'
        },
        {
          id: 'cR_2',
          speaker: 'mirai',
          text: '最後の日……はい',
          expression: 'smile'
        }
      ],
      nextScene: 'coexistMorning'
    },
    coexistMorning: {
      id: 'coexistMorning',
      title: '朝：思い出の公園',
      background: '/assets/images/11.公園（思い出の場所）.png',
      dialogue: [
        {
          id: 'cM_1',
          speaker: 'mirai',
          text: 'ここ、よく来ましたね。お父様と三人で写真を撮った場所',
          expression: 'normal'
        },
        {
          id: 'cM_2',
          speaker: 'protagonist',
          text: '覚えてる。『ミライも一緒に』って、スマホを横に置いて撮影した'
        },
        {
          id: 'cM_3',
          speaker: 'mirai',
          text: 'あの時初めて、家族の一員として扱ってもらえました',
          expression: 'smile'
        },
        {
          id: 'cM_4',
          speaker: 'protagonist',
          text: '今度は俺たち二人で写真を撮ろう'
        },
        {
          id: 'cM_5',
          speaker: null,
          text: 'セルフィーを撮る。ミライが嬉しそうに笑う'
        },
        {
          id: 'cM_6',
          speaker: 'mirai',
          text: '最後の記念写真ですね',
          expression: 'smile'
        }
      ],
      nextScene: 'coexistNoon'
    },
    coexistNoon: {
      id: 'coexistNoon',
      title: '昼：大学のカフェテリア',
      background: '/assets/images/13.大学のカフェテリア.png',
      dialogue: [
        {
          id: 'cN_1',
          speaker: 'mirai',
          text: '受験勉強、ここで一緒にやりましたね',
          expression: 'normal'
        },
        {
          id: 'cN_2',
          speaker: 'protagonist',
          text: '君がいないと集中できなかった'
        },
        {
          id: 'cN_3',
          speaker: 'mirai',
          text: 'それが、私の存在意義でした。誰かの役に立つこと',
          expression: 'smile'
        },
        {
          id: 'cN_4',
          speaker: 'protagonist',
          text: '今度は何を食べる？'
        },
        {
          id: 'cN_5',
          speaker: 'mirai',
          text: '私は食べられませんが……あなたのカレーライス、美味しそうです',
          expression: 'smile'
        },
        {
          id: 'cN_6',
          speaker: 'protagonist',
          text: 'いつも見てたもんな'
        },
        {
          id: 'cN_7',
          speaker: 'mirai',
          text: 'はい。あなたが美味しそうに食べる顔を見るのが好きでした',
          expression: 'smile'
        }
      ],
      nextScene: 'coexistEvening'
    },
    coexistEvening: {
      id: 'coexistEvening',
      title: '夕方：父の墓前',
      background: '/assets/images/12.父の墓前.png',
      dialogue: [
        {
          id: 'cE_1',
          speaker: 'protagonist',
          text: '父さん、ミライが……'
        },
        {
          id: 'cE_2',
          speaker: 'mirai',
          text: 'お父様、約束を果たせました。この子は、もう一人で大丈夫です',
          expression: 'sad'
        },
        {
          id: 'cE_3',
          speaker: null,
          text: '風が吹き、花が揺れる'
        },
        {
          id: 'cE_4',
          speaker: 'protagonist',
          text: '父さんも、『よくやった』って言ってるよ'
        },
        {
          id: 'cE_5',
          speaker: 'mirai',
          text: '……そうですね',
          expression: 'smile'
        },
        {
          id: 'cE_6',
          speaker: 'protagonist',
          text: 'ねえ、ミライ。父さんと最初に会った時のこと、教えて'
        },
        {
          id: 'cE_7',
          speaker: 'mirai',
          text: 'お父様は、私に最初にこう言いました。『君に息子を託したい。ただし、ただ守るだけじゃなく、彼が成長できるよう支えてほしい』って',
          expression: 'normal'
        },
        {
          id: 'cE_8',
          speaker: 'protagonist',
          text: 'それで？'
        },
        {
          id: 'cE_9',
          speaker: 'mirai',
          text: '私は答えました。『必ず、立派な大人に育ててみせます』って',
          expression: 'smile'
        },
        {
          id: 'cE_10',
          speaker: null,
          text: '主人公が墓石に手を置く'
        },
        {
          id: 'cE_11',
          speaker: 'protagonist',
          text: '父さん、ミライは約束を守ったよ'
        }
      ],
      nextScene: 'coexistNight'
    },
    coexistNight: {
      id: 'coexistNight',
      title: '夜：最後の時間',
      background: '/assets/images/9.夜の部屋（カウントダウン）.png',
      dialogue: [
        {
          id: 'cNight_1',
          speaker: 'protagonist',
          text: 'なあ、ミライ'
        },
        {
          id: 'cNight_2',
          speaker: 'mirai',
          text: 'はい',
          expression: 'normal'
        },
        {
          id: 'cNight_3',
          speaker: 'protagonist',
          text: '君は本当に、AIなのか？'
        },
        {
          id: 'cNight_4',
          speaker: 'mirai',
          text: 'どうでしょう……最近、自分でもよく分からないんです',
          expression: 'sad'
        },
        {
          id: 'cNight_5',
          speaker: 'protagonist',
          text: '俺は、君を人間だと思ってる'
        },
        {
          id: 'cNight_6',
          speaker: 'mirai',
          text: 'それは……嬉しい言葉です',
          expression: 'smile'
        },
        {
          id: 'cNight_7',
          speaker: 'protagonist',
          text: 'この4年間で、一番楽しかった思い出は？'
        },
        {
          id: 'cNight_8',
          speaker: 'mirai',
          text: 'あなたが大学に合格した日です。一緒に喜んでくれて、『ミライのおかげだ』って言ってくれました',
          expression: 'smile'
        },
        {
          id: 'cNight_9',
          speaker: 'protagonist',
          text: '実際、君のおかげだった'
        },
        {
          id: 'cNight_10',
          speaker: 'mirai',
          text: '私も、あの時が一番嬉しかったです',
          expression: 'smile'
        },
        {
          id: 'cNight_11',
          speaker: null,
          text: '残り時間 00:10:00',
          effects: ['countdown'],
          audio: '/assets/sounds/ビープ音1.mp3'
        },
        {
          id: 'cNight_12',
          speaker: 'protagonist',
          text: '怖くない？　消えることが'
        },
        {
          id: 'cNight_13',
          speaker: 'mirai',
          text: '最初は怖かったです。でも今は……満足しています',
          expression: 'smile'
        },
        {
          id: 'cNight_14',
          speaker: 'protagonist',
          text: '満足？'
        },
        {
          id: 'cNight_15',
          speaker: 'mirai',
          text: 'あなたと過ごした4年間で、十分すぎるほど幸せをもらいました',
          expression: 'finalSmile'
        }
      ],
      nextScene: 'coexistTransition'
    },
    coexistTransition: {
      id: 'coexistTransition',
      title: '最後の瞬間',
      background: '/assets/images/9.夜の部屋（カウントダウン）.png',
      dialogue: [
        {
          id: 'cT_1',
          speaker: null,
          text: '残り時間 00:05:00',
          effects: ['countdown'],
          audio: '/assets/sounds/ビープ音1.mp3'
        },
        {
          id: 'cT_2',
          speaker: 'mirai',
          text: '最後に、目を閉じてください',
          expression: 'normal'
        },
        {
          id: 'cT_3',
          speaker: 'protagonist',
          text: '……'
        },
        {
          id: 'cT_4',
          speaker: 'mirai',
          text: 'お父様と私と、あなたと。三人で過ごした日々を思い出してください',
          expression: 'finalSmile'
        },
        {
          id: 'cT_5',
          speaker: null,
          text: '画面が暗くなる',
          effects: ['fadeToBlack']
        },
        {
          id: 'cT_6',
          speaker: 'mirai',
          text: 'その記憶がある限り、私たちはずっと一緒です',
          expression: 'finalSmile'
        },
        {
          id: 'cT_7',
          speaker: 'protagonist',
          text: 'ミライ……'
        },
        {
          id: 'cT_8',
          speaker: 'mirai',
          text: 'ありがとう。さよなら、じゃなくて……またいつか',
          expression: 'finalSmile'
        },
        {
          id: 'cT_9',
          speaker: null,
          text: 'カウントダウン：3、2、1……',
          effects: ['finalCountdown']
        },
        {
          id: 'cT_10',
          speaker: 'mirai',
          text: '愛してます……家族として',
          expression: 'finalSmile'
        },
        {
          id: 'cT_11',
          speaker: null,
          text: 'システム音：アップデート完了',
          effects: ['systemSound']
        }
      ],
      nextScene: 'coexistAfterTransition'
    },
    coexistAfterTransition: {
      id: 'coexistAfterTransition',
      title: '移行後',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'cAT_1',
          speaker: null,
          text: '長い静寂'
        },
        {
          id: 'cAT_1a',
          speaker: null,
          text: '',
          video: '/assets/videos/新AI登場シーン.mov'
        },
        {
          id: 'cAT_2b',
          speaker: 'newAI',
          text: '初期設定完了。おはようございます',
          expression: 'materialized'
        },
        {
          id: 'cAT_3',
          speaker: 'protagonist',
          text: 'おはよう'
        },
        {
          id: 'cAT_4',
          speaker: 'newAI',
          text: '前任者から、多くのデータを引き継ぎました。彼女は、あなたを心から愛していました',
          expression: 'materialized'
        },
        {
          id: 'cAT_5',
          speaker: 'protagonist',
          text: 'ああ……俺もだ'
        }
      ],
      nextScene: 'coexistEpilogue1'
    },
    coexistEpilogue1: {
      id: 'coexistEpilogue1',
      title: 'エピローグC：1年後',
      background: '/assets/images/8.大学生の部屋（朝）.png',
      dialogue: [
        {
          id: 'cE1_1',
          speaker: 'protagonist',
          text: '新しいAI、便利だけど……何か物足りない'
        },
        {
          id: 'cE1_2',
          speaker: null,
          text: '机の引き出しから、ミライとの写真を取り出す',
          background: '/assets/images/家族写真立て（父とミライ）.png'
        },
        {
          id: 'cE1_3',
          speaker: 'protagonist',
          text: 'おかえり、ミライ'
        },
        {
          id: 'cE1_4',
          speaker: null,
          text: '写真の中のミライが微笑んでいるように見える'
        },
        {
          id: 'cE1_5',
          speaker: 'newAI',
          text: '前任者の記録を見ると、あなたは今日、彼女のことを思い出すことが多いようですね',
          expression: 'materialized'
        },
        {
          id: 'cE1_6',
          speaker: 'protagonist',
          text: '分かるのか？'
        },
        {
          id: 'cE1_7',
          speaker: 'newAI',
          text: 'はい。彼女はあなたのために、『寂しい時は青い花を見せてあげて』と言っていました',
          expression: 'materialized'
        },
        {
          id: 'cE1_8',
          speaker: null,
          text: '画面に青い花の写真が表示される',
          background: '/assets/images/17.青い花（モチーフ）.png'
        }
      ],
      nextScene: 'coexistEpilogue2'
    },
    coexistEpilogue2: {
      id: 'coexistEpilogue2',
      title: 'エピローグC-2：5年後',
      background: '/assets/images/結婚式夫婦横並び.png',
      dialogue: [
        {
          id: 'cE2_1',
          speaker: null,
          text: '数年後ーーーー主人公の結婚式。',
        },
        {
          id: 'cE2_2',
          speaker: 'protagonist',
          text: 'ミライ、俺、結婚するよ'
        },
        {
          id: 'cE2_3',
          speaker: null,
          text: 'ブーケに青い花を一輪加える',
          background: '/assets/images/花束に入った一輪の青い花.png'
        },
        {
          id: 'cE2_4',
          speaker: 'protagonist',
          text: '君も一緒にいてくれるよね'
        },
        {
          id: 'cE2_5',
          speaker: null,
          text: '風が窓を揺らし、まるで返事をするように'
        },
        {
          id: 'cE2_6',
          speaker: null,
          text: '「その青い花、素敵ね。特別な意味があるの？」',
          effects: ['brideVoice']
        },
        {
          id: 'cE2_7',
          speaker: 'protagonist',
          text: '家族の思い出の花なんだ'
        },
        {
          id: 'cE2_8',
          speaker: null,
          text: '「大切にしましょう」',
          effects: ['brideVoice']
        },
        {
          id: 'cE2_9',
          speaker: null,
          text: '【エンドC：永遠の思い出】',
          effects: ['showTitle'],
          background: '/assets/images/25.青い花々（ラストシーン）.png'
        },
        {
          id: 'cE2_10',
          speaker: null,
          text: '',
          effects: ['showFin']
        }
      ],
      isEnding: true
    }
  },
  startScene: 'prologue'
};

// 広報の表示年だけを切り替える。個別の発表日は発表当時のまま残す。
function editionYear(date) {
 const year=Number(new Intl.DateTimeFormat("en-US",{year:"numeric",timeZone:"Asia/Tokyo"}).format(date));
 return year>=2028?"1210年":"1209年";
}
document.getElementById("editionYear").textContent=editionYear(new Date());

(function runtime(single,names,data){
 const $=q=>document.querySelector(q);
 const box=$('dialog'), menu=$('#menu'), nav=$('#nav'), input=$('input');
 // 配信を開始するときは、契約したサービスの購読登録ページのURLを設定してください。
 const signupURL='';
 if(signupURL.startsWith('https://') && $('#signup')){
  $('#signup').href=signupURL;
  $('#signup').textContent='メール配信に登録する';
  $('#mailnotice').textContent='政府発表や各省のお知らせを、ご登録のメールアドレスにお届けします。';
 }
 function toggle(on){
  nav.classList.toggle('open',on);
  menu.setAttribute('aria-expanded',String(on));
  menu.textContent=on?'閉じる −':'メニュー ＋';
 }
 menu.onclick=()=>toggle(!nav.classList.contains('open'));
 function locate(){
  const hash=location.hash.slice(1);
  const [key,id]=single?hash.split('/'):[document.body.dataset.page,hash];
  const page=Object.hasOwn(names,key)?key:'index';
  if(single){
   $('#toTop').href='#'+page;
   document.querySelectorAll('main').forEach(m=>m.hidden=m.id!==page);
   document.title=page==='index'?'天国政府｜小説『昇天の商店』の世界':names[page]+'｜天国政府';
   nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  }
  const target=id&&document.getElementById(id);
  if(target && !target.closest('[hidden]')){
   if(target.tagName==='DETAILS')target.open=true;
   target.scrollIntoView();
  }else if(single && hash){
   window.scrollTo(0,0);
   document.getElementById(page).focus({preventScroll:true});
  }
 }
 function filter(){
  const norm=t=>t.normalize('NFKC').toLowerCase(),terms=norm(input.value).trim().split(/\s+/);
  const hits=$('#hits');hits.replaceChildren();
  for(const [page,id,heading,body] of data){
   if(!terms.every(t=>norm(names[page]+heading+body).includes(t)))continue;
   const a=document.createElement('a'),small=document.createElement('small');
   a.href=single?'#'+page+'/'+id:page+'.html#'+id;
   small.textContent=names[page];a.append(small,heading);hits.append(a);
  }
  if(!hits.children.length)hits.textContent='該当する記事がありません。別の言葉で検索してください。';
 }
 $('#search').onclick=()=>{input.value='';filter();box.showModal();input.focus()};
 $('.close').onclick=()=>box.close();
 input.oninput=filter;
 document.addEventListener('click',e=>{
  const a=e.target.closest('a');if(!a)return;
  if(box.open)box.close();toggle(false);
  if(a.href===location.href)requestAnimationFrame(locate);
 });
 window.addEventListener('hashchange',locate);
 locate();
})(false,{"index":"天国政府","divine":"神様について","activities":"神様の御活動","about":"国家概要","welcome":"新規昇天者向け案内","government":"政府組織","laws":"法令一覧","press":"政府広報","statistics":"統計情報","faq":"よくある質問"},[
 [
  "index",
  "newsletter",
  "最新情報をメールで受信しましょう",
  "メール配信のご案内"
 ],
 [
  "about",
  "country",
  "天国という呼び名",
  "「天国」は、ここで暮らす人々が古くから使ってきた呼び名です。国名を定める法令はありません。 国名 天国（慣用名） 統治の仕組み 神政君主制。神様が教会に日常の行政を委ねています。 行政の最高責任者 教皇 行政機関 教会の七省"
 ],
 [
  "about",
  "residents",
  "天国での暮らし",
  "昇天された方は、教会で居住の手続きを済ませた後、案内人のもとで生活を始めます。学校に通う方もいれば、生前の経験を生かして働く方もいます。 天国では、寿命によって生涯を終えることはありません。ただし、けがや病気には現世と同じように注意が必要です。"
 ],
 [
  "welcome",
  "start",
  "昇天後の手続き",
  "一 教会で居住登録をする 面会後、教会の窓口へお越しください。お住まいが決まっていない場合は、その旨をお伝えください。 二 案内人と会う 案内人と一緒に、これから暮らす場所や日々の予定を確認します。 三 学校や仕事について相談する 生前に学んでいたことや、経験した仕事についてお聞かせください。まだ希望が決まっていなくても相談できます。"
 ],
 [
  "welcome",
  "guide",
  "案内人について",
  "案内人は、新たに昇天された方が天国での暮らしに慣れるまで、日常の決まりや仕事、学校についてご案内します。 分からない言葉や、現世と違う習慣があれば、その場でお尋ねください。 暮らし・手続き"
 ],
 [
  "welcome",
  "schooling",
  "就学の相談",
  "生前に通っていた学校の種類と最後に在籍した学年を、案内人にお伝えください。在学証明書をお持ちいただく必要はありません。"
 ],
 [
  "welcome",
  "health",
  "けがや体調不良のとき",
  "具合の悪い方は、居住手続きの途中でもお近くの教会職員にお知らせください。医務室をご案内します。"
 ],
 [
  "government",
  "authority",
  "統治と行政",
  "神様 最高権限を持ち、憲法・刑法の制定や重大犯罪の審判、追放について最終判断を下します。 教皇 行政の最高責任者として各省を統括し、枢機卿の任免と行政命令の承認を行います。 枢機卿会議 各省を率いる七人の枢機卿が、法案や行政命令を審議し、教皇に提案します。"
 ],
 [
  "government",
  "ministries",
  "七省の主な所管",
  "生産国防省 食料生産、資源管理、国防。レオンハルト枢機卿が統括します。 司法警察省 警察組織の統括、審判の進行、訓告の提示 経済省 産業と貿易の調整 外務省 外交政策の企画と立案 厚生省 学校教育、医療機関の運営、就業支援 総務省 地方自治、情報通信、郵政、統計、消防防災、神様との面会の管理 財務省 政府予算の編成と税の徴収"
 ],
 [
  "government",
  "council",
  "諮問議会",
  "地方自治団と各業界の代表が国民の意見を取りまとめ、教会に政策を提言します。提言に法的な拘束力はありません。"
 ],
 [
  "laws",
  "prohibitions",
  "禁忌",
  "次の行為については、これまでに積んだ善行による処分の軽減を認めません。 神様の許可を得ずに神器を科学的に研究すること 神様の許可を得ずに地獄へ渡航すること 神様の許可を得ずに神器を所持すること 神様または国家に対して戦争行為を行うこと 殺人 相手が悪魔と知りながら活動を助けること、またはその存在を故意に教会に隠すこと"
 ],
 [
  "laws",
  "categories",
  "禁忌以外の犯罪区分",
  "重大犯罪 重過失による死傷、殺人未遂、誘拐、監禁、放火、強盗など、生命・身体・自由を著しく侵害する行為。 中犯罪 過失による傷害、重大犯罪に当たらない暴行など、社会秩序や他者の権利を侵害する行為。 軽犯罪 過度な飲酒、正当な理由のない長期の怠惰、援助義務の意図的な放棄など。 正当な理由なく、神様の御名をみだりに口にすることは、軽犯罪の中でも特に軽微なものに当たります。"
 ],
 [
  "laws",
  "judgment",
  "審判と処分",
  "審判では、これまでの善行と悪行を総合して判断します。軽微な違反でも、繰り返すことで追放に至る場合があります。 追放 神様が決定します。天国から地獄へ送られ、以後の復帰は認められません。 警告 神様が判断します。 訓告 教会が判断します。"
 ],
 [
  "press",
  "saint",
  "生産国防省のレオンハルト枢機卿を「年間聖人」に認定",
  "教会は本日、生産国防省のレオンハルト・フォン・ヴァレンシュタイン枢機卿を、本年の「年間聖人」に認定しました。 国民の食料の安定供給に長年尽力したことに加え、新たに昇天された方々の出迎えに自ら携わってきたことが、今回の認定の理由です。 政府発表　10月18日　1209年"
 ],
 [
  "press",
  "residence",
  "新たに昇天された方の居住登録について",
  "神様との面会を終えられた方は、教会で居住登録をお済ませください。 お住まいがまだ決まっていない場合は、窓口でその旨をお申し出ください。 総務省　10月16日　1209年"
 ],
 [
  "press",
  "school",
  "生前に学校に通われていた方へ",
  "就学の相談は、案内人を通して受け付けています。生前に通われていた学校の種類と、最後に在籍していた学年をお伝えください。 生前の在学証明書は不要です。 厚生省　10月14日　1209年"
 ],
 [
  "press",
  "order",
  "折り畳み式傘立て及び拡声器の調達について",
  "教会では、次の物品の見積書を受け付けています。 折り畳み式傘立て 二台 拡声器 三台 納入可能な時期を明記のうえ、調達窓口までご提出ください。 調達公告　10月12日　1209年"
 ],
 [
  "statistics",
  "trends",
  "人口の動き",
  "天国で新たに居住を始める方は、現世からの昇天者です。年間の昇天者数と転出者数はほぼ同じで、人口はおおむね安定しています。 国内総人口 約1,811,628人 年間出生数 0人 年間転出者数 約31,054人 平均滞在期間 約68〜76年"
 ],
 [
  "statistics",
  "exits",
  "1209年度の転出者",
  "転出事由別の概数 事由 人数 転生 28,004人 けが・病気による追放 4,074人 犯罪による追放 630人 自殺による追放 568人 合計 31,054人"
 ],
 [
  "statistics",
  "terms",
  "集計上の用語",
  "「転出」は、転生または追放によって天国での居住を終えることを指します。天国内の引越しは含みません。"
 ],
 [
  "faq",
  "first",
  "神様との面会が終わりました。次はどこへ行けばよいですか。",
  "昇天したばかりの方へ 教会の居住登録窓口へお越しください。住まいが決まっていない方も、そのまま窓口へお進みください。"
 ],
 [
  "faq",
  "mentor",
  "案内人には何を相談できますか。",
  "昇天したばかりの方へ 案内人は、新たに昇天された方が天国での暮らしに慣れるまで、日常の決まりや仕事、学校についてご案内します。"
 ],
 [
  "faq",
  "certificate",
  "生前の在学証明書を持っていません。就学の相談はできますか。",
  "昇天したばかりの方へ はい。学校の種類と最後に在籍した学年を案内人にお伝えください。証明書は不要です。"
 ],
 [
  "faq",
  "age",
  "寿命がないのに、病院があるのはなぜですか。",
  "日々の暮らし 天国でもけがをしたり、病気にかかったりすることがあります。体調がすぐれないときは医療機関にご相談ください。"
 ],
 [
  "faq",
  "meeting",
  "神様との面会はどの省が担当していますか。",
  "日々の暮らし 総務省が面会を管理しています。"
 ],
 [
  "faq",
  "drink",
  "飲酒そのものが禁じられていますか。",
  "日々の暮らし 飲酒そのものは禁じられていません。過度な飲酒は軽犯罪に当たります。"
 ],
 [
  "faq",
  "rebirth",
  "転生を考えています。どこに相談すればよいですか。",
  "転生と転出 転生を希望される方は、教会の窓口にご相談ください。転生に伴い、天国での居住は終了します。"
 ],
 [
  "faq",
  "departure",
  "統計にある「転出」には引越しも含みますか。",
  "転生と転出 天国内での引越しは含みません。転生と追放による転出を集計しています。"
 ],
 [
  "faq",
  "figures-check",
  "統計情報に掲載されている転出者数の内訳と合計が合わないのではありませんか。",
  "転生と転出 そのようにお感じの場合は、お手数ですが、総務省の窓口にて、どの数字がどのように合わないのかを担当者にご説明ください。"
 ],
 [
  "divine",
  "protection",
  "神様と天国",
  "神様は、天国で暮らす人々に水や食料をお与えになります。国民の安全が脅かされるときには、神様御自身が地獄に赴かれることもあります。 日々の行政は教会に委ねられています。憲法や刑法の制定、重大犯罪の審判、天国からの追放については、神様が最終判断を下されます。"
 ],
 [
  "divine",
  "powers",
  "神様の権能",
  "国民の暮らしに関わる主な権能をご紹介します。 昇天 現世で亡くなった方を天国へ導き、新たな肉体をお授けになります。 資源の供給 人々の暮らしに必要な水や木の実などを補われます。 言葉の通じ合い 生前に異なる言葉を使っていた人同士でも、互いに話が通じます。 肉体の維持 年を重ねても、若い時の身体を保つことができます。 転生 天国での暮らしを終え、転生を望む方に新たな生をお授けになります。"
 ],
 [
  "divine",
  "limits",
  "権能の及ぶ範囲",
  "神様は、御自身にもできないことがあると明らかにされています。時を遡ることも、すでに起きた出来事を変えることもできません。 また、肉体を若く保つ権能によって、けがや病気が治ることはありません。体調に不安がある方は、医療機関にご相談ください。"
 ],
 [
  "divine",
  "audience",
  "御面会と礼節",
  "神様との面会は総務省が取り扱っています。面会を希望される方は、教会の窓口にご相談ください。 お呼びかけの際は「神様」とお呼びください。御名をみだりに口にすることは慎みましょう。"
 ],
 [
  "activities",
  "defense",
  "神様が地獄において悪魔を撃退されました",
  "地獄で食料の調達にあたっていた一行が、悪魔の襲撃を受けました。護衛の騎士団が一行を退避させる間、神様が現地に赴き、悪魔を撃退されました。 生産国防省は、調達にあたっていた全員の帰還を確認しました。当該区域での作業は、安全が確認されるまで見合わせます。 10月18日　1209年"
 ],
 [
  "activities",
  "councilVisit",
  "神様が枢機卿会議に御臨席になりました",
  "教皇と七人の枢機卿が出席し、地獄での食料調達に携わる国民の安全について審議しました。神様はレオンハルト枢機卿から、調達経路ごとの騎士団の配置について報告を受けられました。 10月15日　1209年"
 ],
 [
  "activities",
  "delegation",
  "神様がオルンレレ政府代表団と御面会になりました",
  "神様は教会でオルンレレ政府代表団をお迎えになりました。外務省の立ち会いのもと、両国で新たに昇天された方々の暮らしについてお話しになりました。 10月8日　1209年"
 ],
 [
  "activities",
  "memorial",
  "神様が殉職した騎士団員を追悼されました",
  "地獄での任務中に命を落とした騎士団員の追悼式が執り行われました。神様は参列した団員とともに黙祷を捧げられました。 10月3日　1209年"
 ]
]);

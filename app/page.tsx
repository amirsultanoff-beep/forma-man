'use client';

import { useRef, useState } from 'react';

type Route = 'home' | 'day' | 'plan';

const dayNames = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
const mealSets = [
  ['Омлет с овсянкой и овощами','Греческий йогурт с ягодами','Курица, гречка и свежий салат','Запечённая рыба с овощами'],
  ['Творог с бананом и орехами','Яблоко и протеиновый йогурт','Индейка с рисом и овощами','Говядина с зелёным салатом'],
  ['Овсянка с яйцами и ягодами','Кефир и цельнозерновой хлеб','Рыба с картофелем и салатом','Курица с тушёными овощами'],
  ['Яичница с тостом и авокадо','Творог с ягодами','Говядина с гречкой','Индейка с овощами на гриле'],
  ['Сырники без сахара и йогурт','Банан и миндаль','Куриный плов и салат','Лосось с брокколи'],
  ['Омлет с сыром и томатами','Фрукт и кефир','Паста с индейкой и овощами','Творог с ягодами'],
  ['Овсяноблин с творогом','Йогурт и орехи','Говядина с рисом и салатом','Белая рыба с овощами'],
];
const alternatives = [
  ['Творог с бананом и орехами','Овсянка с яйцами и ягодами','Омлет с сыром и томатами'],
  ['Кефир и цельнозерновой хлеб','Яблоко и протеиновый йогурт','Банан и миндаль'],
  ['Индейка с рисом и овощами','Рыба с картофелем и салатом','Говядина с гречкой'],
  ['Курица с тушёными овощами','Лосось с брокколи','Белая рыба с овощами'],
];

export default function Home() {
  const [route, setRoute] = useState<Route>('home');
  return <main className="win-app">
    <header className="win-header"><button className="win-brand" onClick={() => setRoute('home')}><span>M</span> FORMA</button><div className="win-header-note">Твой спокойный помощник по форме</div><button className="win-profile">АК</button></header>
    {route === 'home' && <Start onChoose={setRoute}/>}
    {route === 'day' && <DayWizard onExit={() => setRoute('home')}/>}
    {route === 'plan' && <PlanWizard onExit={() => setRoute('home')}/>}
  </main>;
}

function Start({ onChoose }: { onChoose:(r:Route)=>void }) {
  return <section className="start-screen">
    <div className="welcome-icon">👋</div><p className="step-caption">ДОБРО ПОЖАЛОВАТЬ</p><h1>Что ты хочешь сделать? *</h1><p className="lead">Выбери одну задачу. Остальное мы покажем по шагам.</p>
    <div className="choice-grid">
      <button className="choice-card blue" onClick={() => onChoose('day')}><span className="choice-icon">◷</span><div><b>Посчитать мой день</b><p>Добавить еду, шаги и увидеть итоговый баланс калорий</p></div><i>→</i></button>
      <button className="choice-card green" onClick={() => onChoose('plan')}><span className="choice-icon">↘</span><div><b>Составить план похудения</b><p>Указать цель и получить персональную программу</p></div><i>→</i></button>
    </div>
  </section>;
}

function Frame({ step, total, title, subtitle, onBack, children, footer }: { step:number; total:number; title:string; subtitle:string; onBack:()=>void; children:React.ReactNode; footer:React.ReactNode }) {
  return <section className="wizard"><div className="wizard-top"><button className="back-button" onClick={onBack}>← Назад</button><span>Шаг {step} из {total}</span></div><div className="step-track">{Array.from({length:total},(_,i)=><span className={i<step?'done':''} key={i}/>)}</div><div className="wizard-copy"><h1>{title}</h1><p>{subtitle}</p></div><div className="wizard-body">{children}</div><footer className="wizard-footer">{footer}</footer></section>;
}

function DayWizard({ onExit }: { onExit:()=>void }) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({height:'180',weight:'92',age:'32'});
  const [photos, setPhotos] = useState<string[]>([]);
  const [grams, setGrams] = useState('350');
  const [comment, setComment] = useState('');
  const [steps, setSteps] = useState('8420');
  const [workout, setWorkout] = useState('Нет');
  const fileRef = useRef<HTMLInputElement>(null);
  const back = () => step === 1 ? onExit() : setStep(step-1);
  const change = (key:keyof typeof profile, value:string) => setProfile({...profile,[key]:value.replace(/\D/g,'')});
  const foodCalories = Math.round(Number(grams || 0) * 1.7);
  const stepCalories = Math.round(Number(steps || 0) * Number(profile.weight || 0) * .00043);
  const workoutCalories = workout === 'Нет' ? 0 : workout === 'Лёгкая, 30 минут' ? 180 : 360;
  const burned = stepCalories + workoutCalories;
  const dailyTarget = Math.max(1600, Math.round((10*Number(profile.weight)+6.25*Number(profile.height)-5*Number(profile.age)+5)*1.3-400));
  const movementGoal = 500;
  const caloriesToBurn = Math.max(0, movementGoal - burned);
  const extraSteps = caloriesToBurn ? Math.ceil(caloriesToBurn / (Number(profile.weight || 80) * .00043) / 100) * 100 : 0;
  const extraKm = (extraSteps * .00075).toFixed(1).replace('.', ',');
  const netCalories = foodCalories - burned;
  if(step===1) return <Frame step={1} total={4} title="Сначала — немного о тебе" subtitle="Эти данные нужны, чтобы считать расход именно для тебя." onBack={back} footer={<button className="win-primary" onClick={()=>setStep(2)}>Далее →</button>}><div className="friendly-form"><Field label="Рост" value={profile.height} unit="см" onChange={v=>change('height',v)}/><Field label="Вес" value={profile.weight} unit="кг" onChange={v=>change('weight',v)}/><Field label="Возраст" value={profile.age} unit="лет" onChange={v=>change('age',v)}/></div></Frame>;
  if(step===2) return <Frame step={2} total={4} title="Добавь еду" subtitle="Можно загрузить до 5 фотографий одного приёма пищи." onBack={back} footer={<button className="win-primary" onClick={()=>setStep(3)}>Далее →</button>}><div className="food-step"><button className="photo-picker" onClick={()=>fileRef.current?.click()}><span>＋</span><b>{photos.length ? 'Добавить ещё фото' : 'Выбрать фотографии'}</b><small>Общий вид, упаковка или состав блюда</small></button><input ref={fileRef} hidden multiple type="file" accept="image/*" onChange={e=>{const items=Array.from(e.target.files||[]).slice(0,5-photos.length).map(URL.createObjectURL);setPhotos([...photos,...items].slice(0,5));e.target.value=''}}/>{photos.length>0&&<div className="photo-list">{photos.map((src,i)=><div key={src}><img src={src} alt={`Фото еды ${i+1}`}/><button aria-label="Удалить фото" onClick={()=>setPhotos(photos.filter((_,n)=>n!==i))}>×</button></div>)}</div>}<div className="food-inputs"><Field label="Примерный общий вес" value={grams} unit="г" onChange={setGrams}/><label className="wide-field"><span>Комментарий</span><textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Например: курица, рис, овощи, немного масла"/></label></div><div className="info-line">ⓘ Чем подробнее комментарий и вес, тем точнее предварительная оценка.</div></div></Frame>;
  if(step===3) return <Frame step={3} total={4} title="Сколько ты двигался?" subtitle="Укажи шаги и, если была, дополнительную нагрузку." onBack={back} footer={<button className="win-primary" onClick={()=>setStep(4)}>Показать результат →</button>}><div className="activity-step"><Field label="Шаги за сегодня" value={steps} unit="шагов" onChange={setSteps}/><label className="select-field"><span>Другая физическая нагрузка</span><select value={workout} onChange={e=>setWorkout(e.target.value)}><option>Нет</option><option>Лёгкая, 30 минут</option><option>Интенсивная, 45 минут</option></select></label></div></Frame>;
  return <Frame step={4} total={4} title="Итоги твоего дня" subtitle="Теперь всё видно в одном месте: получил, потратил и что делать дальше." onBack={back} footer={<><button className="win-secondary" onClick={onExit}>На главный экран</button><button className="win-primary" onClick={()=>setStep(2)}>Добавить ещё еду</button></>}><div className="result-card"><div className="result-main"><span>ЧИСТЫЙ БАЛАНС</span><b>{netCalories}</b><small>ккал получено после вычета активности</small></div><div className="result-metrics result-four"><div><span>Получено с едой</span><b>+{foodCalories}</b><small>ккал, предварительно</small></div><div><span>Потрачено</span><b>−{burned}</b><small>шаги и нагрузка</small></div><div><span>Можно употребить</span><b>{Math.max(0,dailyTarget-netCalories)}</b><small>ккал до нормы</small></div><div><span>Цель активности</span><b>{movementGoal}</b><small>ккал за день</small></div></div>{caloriesToBurn>0?<div className="action-card"><div className="action-symbol">🚶</div><div><span>РЕКОМЕНДАЦИЯ НА СЕГОДНЯ</span><h2>Потрать ещё {caloriesToBurn} ккал</h2><p>Для этого пройди примерно <b>{extraSteps.toLocaleString('ru-RU')} шагов</b> или <b>{extraKm} км</b> спокойным темпом.</p></div></div>:<div className="action-card complete"><div className="action-symbol">✓</div><div><span>ЦЕЛЬ ВЫПОЛНЕНА</span><h2>Активности на сегодня достаточно</h2><p>Ты уже выполнил ориентир по движению. Восстановись и не увеличивай нагрузку только ради цифры.</p></div></div>}<div className="result-advice"><span>i</span><p><b>Как считается результат.</b><br/>Расход по шагам зависит от веса и является приблизительным. Оценку еды нужно подтвердить после подключения ИИ-анализа фотографий.</p></div></div></Frame>;
}

function PlanWizard({ onExit }: { onExit:()=>void }) {
  const [step,setStep]=useState(1); const [profile,setProfile]=useState({height:'180',weight:'92',age:'32'}); const [target,setTarget]=useState('82'); const [pace,setPace]=useState('0.5'); const [mode,setMode]=useState<'simple'|'weekly'>('weekly');
  const [selectedDay,setSelectedDay]=useState(0); const [replacements,setReplacements]=useState<Record<string,string>>({});
  const back=()=>step===1?onExit():setStep(step-1); const change=(k:keyof typeof profile,v:string)=>setProfile({...profile,[k]:v.replace(/\D/g,'')}); const weeks=Math.max(1,Math.ceil((Number(profile.weight)-Number(target))/Number(pace||.5)));
  const currentMeals=mealSets[selectedDay].map((meal,index)=>replacements[`${selectedDay}-${index}`]||meal);
  const replaceMeal=(index:number)=>{const key=`${selectedDay}-${index}`;const list=alternatives[index];const current=currentMeals[index];const next=list[(list.indexOf(current)+1)%list.length];setReplacements(previous=>({...previous,[key]:next}))};
  if(step===1)return <Frame step={1} total={3} title="Расскажи о себе" subtitle="Три значения — и мы сможем рассчитать безопасную отправную точку." onBack={back} footer={<button className="win-primary" onClick={()=>setStep(2)}>Далее →</button>}><div className="friendly-form"><Field label="Рост" value={profile.height} unit="см" onChange={v=>change('height',v)}/><Field label="Вес" value={profile.weight} unit="кг" onChange={v=>change('weight',v)}/><Field label="Возраст" value={profile.age} unit="лет" onChange={v=>change('age',v)}/></div></Frame>;
  if(step===2)return <Frame step={2} total={3} title="Какой план тебе нужен?" subtitle="Выбери формат и желаемый результат." onBack={back} footer={<button className="win-primary" onClick={()=>setStep(3)}>Составить план →</button>}><div className="plan-choices"><button className={mode==='simple'?'picked':''} onClick={()=>setMode('simple')}><span>◎</span><div><b>Простой расчёт</b><p>Дневная норма калорий и БЖУ</p></div></button><button className={mode==='weekly'?'picked':''} onClick={()=>setMode('weekly')}><span>▦</span><div><b>Программа по неделям</b><p>Этапы, контроль и корректировки</p></div></button></div><div className="friendly-form two"><Field label="Желаемый вес" value={target} unit="кг" onChange={setTarget}/><label className="select-field"><span>Желаемый темп</span><select value={pace} onChange={e=>setPace(e.target.value)}><option value="0.3">0,3 кг в неделю</option><option value="0.5">0,5 кг в неделю</option><option value="0.7">0,7 кг в неделю</option></select></label></div></Frame>;
  return <Frame step={3} total={3} title="Твоя программа готова" subtitle="Спокойный темп без экстремальных ограничений." onBack={back} footer={<button className="win-secondary" onClick={onExit}>На главный экран</button>}><div className="plan-result"><div className="plan-summary"><span>ПУТЬ К ЦЕЛИ</span><b>{profile.weight} → {target} кг</b><p>Ориентировочно {weeks} недель · темп {pace} кг/неделю</p></div>{mode==='simple'?<div className="plan-rows"><div><span>Дневная норма</span><b>1 920 ккал</b></div><div><span>Белок</span><b>150 г</b></div><div><span>Жиры</span><b>70 г</b></div><div><span>Углеводы</span><b>175 г</b></div></div>:<div className="week-cards"><div><span>1–2</span><b>Адаптация</b><p>Фиксируем питание и вес без резких изменений.</p></div><div><span>3–8</span><b>Рабочий темп</b><p>Сохраняем умеренный дефицит и активность.</p></div><div><span>Каждые 2 недели</span><b>Проверка</b><p>Корректируем калории по фактическому прогрессу.</p></div></div>}<div className="ration-heading"><div><span>РАЦИОН НА 7 ДНЕЙ</span><h2>{dayNames[selectedDay]}</h2><p>1 905 ккал · белок 151 г · жиры 68 г · углеводы 174 г</p></div></div><div className="day-tabs">{dayNames.map((day,index)=><button className={selectedDay===index?'active':''} onClick={()=>setSelectedDay(index)} key={day}><b>{day.slice(0,2)}</b><span>{index+24}</span></button>)}</div><div className="meal-plan"><Meal time="08:00" icon="🍳" title="Завтрак" dish={currentMeals[0]} details="порция 350 г · белок 32 г" kcal="480" onReplace={()=>replaceMeal(0)}/><Meal time="11:00" icon="🥛" title="Перекус" dish={currentMeals[1]} details="порция 250 г · белок 19 г" kcal="310" onReplace={()=>replaceMeal(1)}/><Meal time="14:00" icon="🍗" title="Обед" dish={currentMeals[2]} details="порция 520 г · белок 54 г" kcal="625" onReplace={()=>replaceMeal(2)}/><Meal time="19:00" icon="🐟" title="Ужин" dish={currentMeals[3]} details="порция 500 г · белок 46 г" kcal="490" onReplace={()=>replaceMeal(3)}/></div><div className="replace-hint">Нажми «Заменить» у блюда — калорийность дня останется примерно такой же.</div><div className="ration-actions"><button className="win-secondary" onClick={()=>[0,1,2,3].forEach(replaceMeal)}>↻ Заменить весь день</button><button className="win-primary">Сохранить рацион</button></div><p className="medical-note">Это пример информационного рациона, а не медицинское назначение. Аллергии и ограничения необходимо указать перед использованием плана.</p></div></Frame>;
}

function Field({label,value,unit,onChange}:{label:string;value:string;unit:string;onChange:(v:string)=>void}){return <label className="win-field"><span>{label}</span><div><input value={value} inputMode="decimal" onChange={e=>onChange(e.target.value)}/><b>{unit}</b></div></label>}

function Meal({time,icon,title,dish,details,kcal,onReplace}:{time:string;icon:string;title:string;dish:string;details:string;kcal:string;onReplace:()=>void}){return <article className="meal-plan-row"><time>{time}</time><span className="meal-plan-icon">{icon}</span><div><span>{title}</span><b>{dish}</b><small>{details}</small></div><strong>{kcal}<small>ккал</small></strong><button className="meal-replace" aria-label={`Заменить: ${dish}`} onClick={onReplace}>Заменить</button></article>}

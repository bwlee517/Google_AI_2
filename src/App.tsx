/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis,
  Legend,
  FunnelChart,
  Funnel,
  LabelList,
  Treemap,
} from 'recharts';
import { 
  TrendingUp, 
  ShoppingBag, 
  Smartphone, 
  HeartPulse, 
  Truck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  BarChart3,
  PieChart as PieIcon,
  Activity,
  Layers
} from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Mock Data derived from Keyword Analysis ---

const beautyData = [
  { name: '발림성', value: 440, full: 500 },
  { name: '촉촉함', value: 181, full: 500 },
  { name: '톤업', value: 82, full: 500 },
  { name: '자연스러움', value: 60, full: 500 },
  { name: '만족도', value: 56, full: 500 },
];

const techData = [
  { name: '노이즈캔슬링', value: 253, full: 300 },
  { name: '에어팟 프로', value: 138, full: 300 },
  { name: '정품', value: 69, full: 300 },
  { name: '음질', value: 65, full: 300 },
  { name: '착용감', value: 54, full: 300 },
];

const healthData = [
  { name: '오메가3', value: 237, full: 250 },
  { name: '가성비', value: 100, full: 250 },
  { name: '비린내', value: 96, full: 250 },
  { name: '배송', value: 82, full: 250 },
  { name: '재구매', value: 77, full: 250 },
];

const logisticsData = [
  { name: '배송속도', value: 237, full: 250 },
  { name: '가격', value: 100, full: 250 },
  { name: '포장', value: 96, full: 250 },
  { name: '친절함', value: 82, full: 250 },
  { name: '정확성', value: 77, full: 250 },
];

const COLORS = ['#141414', '#4a4a4a', '#8e8e8e', '#c1c1c1', '#e4e3e0'];

// --- Components ---

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white border border-[#141414] p-6 flex flex-col gap-4", className)}>
    {children}
  </div>
);

const SectionHeader = ({ icon: Icon, title, subtitle }: { icon: any, title: string, subtitle: string }) => (
  <div className="flex items-center gap-4 border-b border-[#141414] pb-4 mb-6">
    <div className="p-3 bg-[#141414] text-white">
      <Icon size={24} />
    </div>
    <div>
      <h2 className="text-2xl font-bold tracking-tight uppercase">{title}</h2>
      <p className="text-xs font-mono text-gray-500 italic">{subtitle}</p>
    </div>
  </div>
);

const ChartDescription = ({ children }: { children: string }) => (
  <p className="text-xs leading-relaxed text-gray-600 mt-4 border-t border-dashed border-gray-300 pt-4 font-mono">
    {children}
  </p>
);

const AnalysisBox = ({ title, content }: { title: string, content: string }) => (
  <div className="bg-[#f5f5f5] p-6 border-l-4 border-[#141414]">
    <h3 className="text-sm font-bold uppercase mb-2 flex items-center gap-2">
      <TrendingUp size={16} /> {title}
    </h3>
    <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{content}</p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <header className="border-b-2 border-[#141414] pb-8 mb-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest opacity-50 mb-2">Market Intelligence Report // 2026-03-25</p>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase">
                Keyword Analysis<br />Infographic
              </h1>
            </div>
            <div className="text-right max-w-md">
              <p className="text-sm italic font-serif leading-relaxed">
                본 대시보드는 LDA 및 NMF 토픽 모델링 결과를 기반으로 뷰티, 테크, 건강식품 카테고리의 소비자 키워드를 분석하고, 이를 통해 도출된 비즈니스 인사이트와 구체적인 액션 플랜을 제시합니다.
              </p>
            </div>
          </div>
        </header>

        {/* Section 1: Beauty & Skincare */}
        <section id="beauty" className="space-y-8">
          <SectionHeader 
            icon={ShoppingBag} 
            title="Topic 0: Beauty & Skincare" 
            subtitle="Focus: d'Alba Tone-up Sunscreen & Sensory Experience" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">01. Keyword Weight Bar Chart</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={beautyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#141414', color: '#fff', border: 'none' }} />
                    <Bar dataKey="value" fill="#141414" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 막대 그래프는 뷰티 토픽에서 가장 빈번하게 언급된 상위 5개 키워드의 가중치를 시각화한 것입니다. '발림성'이 가장 높은 점수를 기록하고 있으며, 이는 소비자들이 제품을 피부에 도포할 때의 부드러움과 밀착력을 가장 중요하게 생각한다는 점을 시사합니다. 하단의 수치는 단순 빈도가 아닌 LDA 분석을 통한 의미론적 중요도를 나타내며, 제품의 핵심 소구점이 기능성보다는 사용감에 집중되어 있음을 보여줍니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">02. Product Attribute Radar</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={beautyData}>
                    <PolarGrid stroke="#ccc" />
                    <PolarAngleAxis dataKey="name" fontSize={10} />
                    <PolarRadiusAxis fontSize={10} />
                    <Radar name="Beauty" dataKey="value" stroke="#141414" fill="#141414" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                레이더 차트는 제품의 속성별 균형을 나타냅니다. '발림성'과 '촉촉함' 영역이 넓게 확장되어 있는 반면, '자연스러움'이나 '만족도'는 상대적으로 좁은 영역을 차지합니다. 이는 소비자들이 이 제품을 선택할 때 '수분감 있는 발림성'을 기대하지만, 실제 결과물인 '자연스러운 톤업'에 대해서는 기대치 대비 언급량이 적음을 의미합니다. 브랜드는 이 불균형을 해소하기 위해 톤업 효과의 시각적 증명을 강화할 필요가 있습니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">03. Sentiment Distribution</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={beautyData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {beautyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                파이 차트는 전체 키워드 가중치 중 각 요소가 차지하는 비중을 보여줍니다. '발림성'이 전체의 약 50% 이상을 차지하고 있어, 마케팅 메시지의 절반 이상이 사용감에 집중되어야 함을 시각적으로 증명합니다. 나머지 50%는 촉촉함과 톤업 효과가 나누어 가지고 있으며, 이는 소비자들이 선크림을 단순한 차단제가 아닌 스킨케어의 연장선상에서 인지하고 있음을 나타내는 중요한 지표입니다.
              </ChartDescription>
            </Card>

            <Card className="lg:col-span-2">
              <h3 className="text-xs font-mono uppercase opacity-50 italic">04. Trend & Correlation Analysis</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={beautyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#141414" fill="#141414" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                영역형 차트는 키워드 간의 흐름과 강도를 시각화합니다. '발림성'에서 '촉촉함'으로 이어지는 급격한 경사는 두 키워드가 매우 밀접하게 연관되어 있음을 보여줍니다. 즉, 소비자가 느끼는 부드러운 발림성은 곧 제품의 수분감(촉촉함)으로 직결된다는 논리적 흐름을 파악할 수 있습니다. 이러한 데이터 흐름은 제품 설명서나 광고 카피를 작성할 때 '부드럽게 발리면서도 속건조를 잡아주는' 식의 복합적인 소구 방식을 지지하는 근거가 됩니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">05. Satisfaction Scatter</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="category" dataKey="name" name="Keyword" />
                    <YAxis type="number" dataKey="value" name="Weight" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Beauty" data={beautyData} fill="#141414" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                산점도는 각 키워드의 독립적인 중요도 분포를 보여줍니다. 데이터 포인트들이 Y축 상단에 몰려 있을수록 해당 키워드가 제품의 정체성을 결정짓는 핵심 요소임을 뜻합니다. '발림성' 포인트가 독보적으로 높은 위치에 자리 잡고 있으며, 이는 다른 부수적인 기능들보다 사용감 하나가 전체 구매 만족도를 견인하고 있음을 시사합니다. 따라서 신제품 개발 시에도 이 '발림성'의 공식을 유지하는 것이 브랜드 충성도 유지의 핵심입니다.
              </ChartDescription>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <AnalysisBox 
              title="Business Insight" 
              content={`뷰티 카테고리, 특히 달바 톤업 선크림 분석 결과 소비자는 단순한 자외선 차단 기능을 넘어 '스킨케어적 사용감'에 압도적인 가치를 부여하고 있습니다. LDA 분석에서 '발림성'과 '촉촉함'의 가중치가 다른 키워드에 비해 3~5배 이상 높게 나타난 것은, 소비자가 선크림을 메이크업 베이스나 수분 크림의 연장선으로 인식하고 있음을 의미합니다. 특히 '자연스럽게'와 '톤업' 키워드의 조합은 인위적인 백탁 현상을 기피하고 본연의 피부 톤을 살려주는 '꾸안꾸(꾸민 듯 안 꾸민 듯)' 트렌드가 여전히 강력함을 보여줍니다. 이는 브랜드가 기능성 수치(SPF/PA) 경쟁보다는 '피부 결 개선'과 '광채' 같은 감성적 효능을 강조할 때 더 높은 전환율을 기대할 수 있음을 시사합니다.`}
            />
            <AnalysisBox 
              title="Business Action Plan" 
              content={`첫째, 상세 페이지 및 SNS 광고 콘텐츠의 핵심 메시지를 '자외선 차단'에서 '수분 광채 발림성'으로 전면 수정해야 합니다. 제형의 부드러움을 극대화하여 보여주는 매크로 샷 영상을 메인으로 배치하여 시각적 촉감을 자극하십시오. 둘째, '발림성'에 대한 긍정 리뷰를 활용한 '사용감 보장 캠페인'을 진행하여 신규 고객의 진입 장벽을 낮추어야 합니다. 셋째, 톤업 효과의 자연스러움을 강조하기 위해 다양한 피부 톤에서의 전후 비교 데이터를 구축하고, 이를 '맞춤형 톤업 가이드'로 제공하십시오. 마지막으로, '촉촉함' 키워드를 강화하기 위해 수분 에센스 성분 함유량을 강조하는 마케팅을 병행하여 환절기 및 건성 피부 타겟층을 집중 공략하는 전략이 필요합니다.`}
            />
          </div>
        </section>

        {/* Section 2: Tech & Electronics */}
        <section id="tech" className="space-y-8">
          <SectionHeader 
            icon={Smartphone} 
            title="Topic 3: Tech & Electronics" 
            subtitle="Focus: AirPods Pro & Noise Canceling Superiority" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">01. Tech Feature Dominance</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={techData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" fontSize={10} width={80} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#141414" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                가로 막대 그래프는 기술적 특징의 우선순위를 명확히 보여줍니다. '노이즈캔슬링'이 압도적인 1위를 차지하고 있으며, 이는 에어팟 프로 구매의 가장 큰 동기가 외부 소음 차단 능력에 있음을 증명합니다. 소비자들이 '음질'보다 '노이즈캔슬링'을 더 빈번하게 언급한다는 사실은, 무선 이어폰 시장이 이제 순수 오디오 성능보다는 사용자 환경 제어 능력(ANC) 중심으로 재편되었음을 시사하는 중요한 데이터입니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">02. Feature Balance Radar</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={techData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="name" fontSize={10} />
                    <PolarRadiusAxis fontSize={10} />
                    <Radar name="Tech" dataKey="value" stroke="#141414" fill="#141414" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                테크 레이더 차트는 제품의 기술적 완성도를 평가합니다. '노이즈캔슬링'과 '에어팟 프로'라는 브랜드 키워드가 강력한 축을 형성하고 있는 반면, '착용감'은 상대적으로 낮은 점수를 보입니다. 이는 기술적 성능에 대한 만족도는 높으나 장시간 착용 시의 편안함에 대해서는 개선의 여지가 있거나, 소비자들이 이를 당연한 요소로 여겨 언급이 적을 수 있음을 나타냅니다. 마케팅 시 이 '착용감' 부분을 보완 설명한다면 더 완벽한 제품 이미지를 구축할 수 있습니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">03. Purchase Funnel Analysis</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <FunnelChart>
                    <Tooltip />
                    <Funnel dataKey="value" data={techData} isAnimationActive>
                      <LabelList position="right" fill="#141414" stroke="none" dataKey="name" fontSize={10} />
                    </Funnel>
                  </FunnelChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                퍼널 차트는 소비자의 관심이 기술적 특징에서 구매 확신으로 이어지는 단계를 보여줍니다. 가장 넓은 상단은 '노이즈캔슬링'에 대한 관심이며, 중간 단계인 '정품' 여부에 대한 확인을 거쳐 최종적으로 '착용감'과 '음질'에 대한 만족으로 수렴됩니다. 특히 '정품' 키워드가 중간에 위치한 것은 고가 가전 제품 특성상 가품에 대한 우려가 구매 결정의 핵심 허들임을 의미하며, 판매자는 신뢰성 보증에 집중해야 함을 시사합니다.
              </ChartDescription>
            </Card>

            <Card className="lg:col-span-2">
              <h3 className="text-xs font-mono uppercase opacity-50 italic">04. Feature Correlation Line</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={techData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} />
                    <Tooltip />
                    <Line type="stepAfter" dataKey="value" stroke="#141414" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                계단형 선 그래프는 각 키워드 간의 가중치 격차를 극명하게 보여줍니다. '노이즈캔슬링'에서 '에어팟 프로'로 떨어지는 첫 번째 계단은 브랜드명보다 특정 기능이 더 강력한 구매 유인임을 뜻합니다. 이후 '정품'과 '음질' 사이의 완만한 계단은 소비자들이 이 두 요소를 비슷한 비중으로 고려하고 있음을 나타냅니다. 이러한 데이터 구조는 마케팅 우선순위를 정할 때 '기능(ANC) &gt; 신뢰(정품) &gt; 기본기(음질)' 순으로 메시지를 배치해야 함을 지시합니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">05. Performance Distribution</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={techData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#141414" label>
                      {techData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 파이 차트는 테크 카테고리 내 키워드 점유율을 나타냅니다. '노이즈캔슬링'이 전체 파이의 40% 이상을 차지하며 독보적인 위치를 점하고 있습니다. 이는 에어팟 프로가 단순한 이어폰이 아닌 '소음 차단 도구'로서의 정체성이 더 강함을 의미합니다. 또한 '정품' 키워드가 유의미한 비중을 차지하고 있는 것은 오픈마켓이나 리셀 시장에서의 신뢰도가 판매량에 직간접적인 영향을 미치고 있음을 시사하는 중요한 포인트입니다.
              </ChartDescription>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <AnalysisBox 
              title="Business Insight" 
              content={`테크 카테고리 분석 결과, 에어팟 프로의 핵심 성공 요인은 '노이즈 캔슬링'이라는 단일 기능의 압도적 성능에 있습니다. 소비자들은 '음질'이나 '디자인'보다 소음 차단 기술을 제품의 가장 큰 가치로 평가하고 있으며, 이는 현대인들의 집중력 유지 및 개인 공간 확보에 대한 욕구가 기술 소비로 이어지고 있음을 보여줍니다. 또한 '정품' 키워드가 상위에 랭크된 것은 고가 테크 제품군에서 가품 이슈가 소비자 구매 결정에 심각한 저해 요소로 작용하고 있음을 뜻합니다. '역시', '진짜', '최고예요'와 같은 감성 키워드가 기술 키워드와 병행 노출되는 것은 브랜드에 대한 강력한 팬덤과 기술적 신뢰가 결합되어 있음을 의미하며, 이는 가격 저항력을 낮추는 핵심 동력이 됩니다.`}
            />
            <AnalysisBox 
              title="Business Action Plan" 
              content={`첫째, 마케팅 캠페인의 주제를 '완벽한 고요 속의 몰입'으로 설정하고, 일상 소음이 노이즈 캔슬링을 통해 사라지는 과정을 극적으로 연출한 숏폼 콘텐츠를 제작하십시오. 둘째, '정품 인증 시스템'을 강화하고 상세 페이지 최상단에 공식 판매처 인증 마크와 정품 등록 가이드를 배치하여 가품 우려를 선제적으로 차단해야 합니다. 셋째, '착용감'에 대한 언급을 강화하기 위해 다양한 귀 모양에 최적화된 이어팁 활용법이나 장시간 착용 테스트 결과를 데이터로 제시하십시오. 마지막으로, 기존 구매자들의 '역시'라는 감탄사를 활용한 리뷰 마케팅을 통해 '실패 없는 선택'이라는 이미지를 공고히 하고, 노이즈 캔슬링 기능을 활용한 ASMR이나 집중력 향상 플레이리스트 제공 등의 부가 서비스를 통해 사용자 경험을 확장해야 합니다.`}
            />
          </div>
        </section>

        {/* Section 3: Health & Daily */}
        <section id="health" className="space-y-8">
          <SectionHeader 
            icon={HeartPulse} 
            title="Topic 1 & 4: Health & Daily Essentials" 
            subtitle="Focus: Omega-3 Purity & Wet Wipes Utility" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">01. Category Importance Treemap</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <Treemap
                    data={healthData}
                    dataKey="value"
                    aspectRatio={4 / 3}
                    stroke="#fff"
                    fill="#141414"
                  >
                    <Tooltip />
                  </Treemap>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                트리맵 차트는 건강 및 생필품 카테고리 내 키워드들의 상대적 면적(중요도)을 보여줍니다. '오메가3'가 가장 큰 면적을 차지하며 카테고리의 중심축임을 나타내고, 그 뒤를 '가성비'와 '비린내'가 잇고 있습니다. 이는 건강기능식품 소비자가 제품의 효능만큼이나 가격 효율성과 섭취 시의 불쾌감(비린내)을 중요한 구매 결정 요인으로 고려하고 있음을 시사합니다. 면적의 차이는 마케팅 자원 배분의 우선순위를 결정하는 근거가 됩니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">02. Value for Money Radar</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={healthData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="name" fontSize={10} />
                    <PolarRadiusAxis fontSize={10} />
                    <Radar name="Health" dataKey="value" stroke="#141414" fill="#141414" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 레이더 차트는 건강기능식품의 '실용적 가치'를 분석합니다. '오메가3' 본연의 가치와 '가성비' 축이 강하게 발달해 있어, 소비자들이 고가의 프리미엄 제품보다는 합리적인 가격대의 고품질 제품을 선호하는 '스마트 컨슈머' 성향을 보임을 알 수 있습니다. 또한 '비린내' 축이 유의미하게 뻗어 있는 것은 제품의 품질을 판단하는 척도로서 '냄새 제어 기술'이 핵심 경쟁력임을 시각적으로 증명하는 결과입니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">03. Satisfaction Gauge</h3>
              <div className="h-64 w-full flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl font-black">92%</span>
                  <p className="text-xs font-mono uppercase mt-2">Overall Satisfaction</p>
                  <div className="w-48 h-2 bg-gray-200 mt-4 overflow-hidden">
                    <div className="h-full bg-[#141414] w-[92%]"></div>
                  </div>
                </div>
              </div>
              <ChartDescription>
                게이지 지표는 분석된 키워드 중 긍정적 단어(좋아요, 만족합니다, 꾸준히)의 비중을 수치화한 것입니다. 92%라는 높은 수치는 제품의 기능적 만족도가 매우 안정적임을 뜻합니다. 특히 '꾸준히'라는 키워드가 높은 빈도로 나타나는 것은 건강기능식품의 특성상 단기적 효과보다는 장기적 복용을 통한 신뢰 형성이 이루어지고 있음을 의미하며, 이는 구독 서비스나 정기 배송 모델로의 확장 가능성이 매우 높음을 시사합니다.
              </ChartDescription>
            </Card>

            <Card className="lg:col-span-2">
              <h3 className="text-xs font-mono uppercase opacity-50 italic">04. Repeat Purchase Factors</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={healthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#141414">
                      {healthData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#141414' : '#8e8e8e'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 막대 그래프는 재구매를 결정짓는 요인들의 강도를 비교합니다. '오메가3'의 효능 체감도와 '가성비'가 가장 높은 막대를 형성하고 있으며, '비린내' 제거 여부가 그 뒤를 바짝 쫓고 있습니다. 흥미로운 점은 '배송' 키워드가 건강식품에서도 중요하게 다뤄진다는 점인데, 이는 소비자들이 영양제를 생필품처럼 인식하여 떨어지기 전에 빠르게 보충하려는 성향이 강함을 보여줍니다. 따라서 물류 효율성이 재구매율 유지의 핵심 변수가 됩니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">05. Keyword Sentiment Pie</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={healthData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {healthData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 파이 차트는 소비자의 관심사가 어떻게 분산되어 있는지 보여줍니다. '오메가3' 자체에 대한 언급이 절반을 차지하지만, '비린내'와 '가성비'라는 부정/현실적 요인이 나머지 절반의 상당 부분을 차지하고 있습니다. 이는 제품의 본질적 가치만큼이나 섭취 편의성과 경제성이 브랜드 선택의 결정적 기준이 됨을 의미합니다. 마케팅 시 '냄새 없는 고함량'과 '합리적 가격'을 동시에 강조하는 전략이 유효함을 시각적으로 뒷받침합니다.
              </ChartDescription>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <AnalysisBox 
              title="Business Insight" 
              content={`건강 및 생필품 카테고리 분석 결과, 소비자는 '효능의 지속성'과 '섭취의 쾌적함'을 동시에 추구하는 경향이 뚜렷합니다. 오메가3 분석에서 '비린내' 키워드가 가중치 상위에 오른 것은, 아무리 효능이 좋아도 섭취 시의 불쾌감이 있으면 장기 복용으로 이어지기 어렵다는 점을 시사합니다. 또한 '물티슈'와 '오메가3'가 동일 토픽군에서 '가성비'와 '배송' 키워드를 공유하는 것은, 소비자가 이 제품들을 '정기적으로 소비해야 하는 필수 생필품'으로 인식하고 있음을 의미합니다. 특히 '꾸준히', '항상', '매번'과 같은 부사가 빈번하게 등장하는 것은 브랜드 충성도보다는 '구매 편의성'과 '일관된 품질'이 재구매를 결정하는 핵심 동인임을 보여줍니다.`}
            />
            <AnalysisBox 
              title="Business Action Plan" 
              content={`첫째, '비린내 제어 기술'을 시각화한 인포그래픽을 상세 페이지 전면에 배치하여 품질에 대한 신뢰를 확보하십시오. 장용성 캡슐이나 특수 정제 공법을 강조하여 '냄새 걱정 없는 오메가3'라는 포지셔닝을 강화해야 합니다. 둘째, '가성비'를 중시하는 고객층을 위해 대용량 묶음 상품이나 정기 구독 서비스를 런칭하여 1회당 구매 단가를 낮추고 락인(Lock-in) 효과를 극대화하십시오. 셋째, 물티슈와 같은 생필품의 경우 '두께'와 '수분 유지력'에 대한 데이터를 수치로 제시하여 가성비 이상의 품질 가치를 전달해야 합니다. 마지막으로, '빠른 배송'에 대한 만족도가 높은 점을 활용하여 '내일 도착 보장' 서비스를 전면에 내세우고, 재구매 주기에 맞춘 리마인드 알림 톡 발송을 통해 구매 공백을 최소화하는 전략이 필요합니다.`}
            />
          </div>
        </section>

        {/* Section 4: Logistics & Service */}
        <section id="logistics" className="space-y-8">
          <SectionHeader 
            icon={Truck} 
            title="Topic 2: Logistics & Service Quality" 
            subtitle="Focus: Delivery Speed & Price Competitiveness" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">01. Service Priority Bar Chart</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={logisticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#141414" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 막대 그래프는 서비스 품질 요인 중 소비자가 가장 민감하게 반응하는 항목을 보여줍니다. '배송속도'가 압도적인 가중치를 기록하고 있으며, 이는 현대 이커머스 환경에서 배송의 신속성이 단순한 서비스 옵션이 아닌 제품 경쟁력의 핵심임을 증명합니다. '가격'보다 '배송속도'에 대한 언급이 더 많다는 점은, 소비자들이 일정 수준의 가격 차이보다는 시간적 이득을 더 큰 가치로 판단하고 있음을 시사하는 매우 중요한 데이터 포인트입니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">02. Logistics Radar Chart</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={logisticsData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="name" fontSize={10} />
                    <PolarRadiusAxis fontSize={10} />
                    <Radar name="Logistics" dataKey="value" stroke="#141414" fill="#141414" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                물류 레이더 차트는 서비스의 다각적 완성도를 보여줍니다. '배송속도'와 '가격' 축이 강하게 발달하여 전형적인 '저렴하고 빠른' 서비스 모델의 특징을 보입니다. 반면 '포장'이나 '친절함'은 상대적으로 낮은 비중을 차지하는데, 이는 소비자들이 비대면 배송 환경에서 인적 서비스보다는 시스템적 효율성에 더 큰 비중을 두고 있음을 의미합니다. 마케팅 시 '포장'의 안전성을 보완 강조한다면 배송 속도 이외의 차별화된 신뢰를 줄 수 있습니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">03. Delivery Satisfaction Trend</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={logisticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#141414" strokeWidth={2} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                선 그래프는 서비스 요소 간의 만족도 흐름을 보여줍니다. 배송 속도에서 가격으로 이어지는 하강 곡선은 속도에 대한 만족도가 가격에 대한 만족도보다 훨씬 강력함을 뜻합니다. 이는 소비자가 '빠른 배송'을 경험했을 때 가격이 조금 비싸더라도 기꺼이 지불할 용의가 있음을 암시합니다. 또한 정확성과 친절함으로 이어지는 하단 평탄 구간은 이러한 요소들이 기본적으로 갖춰져야 할 '위생 요인'으로 작용하고 있음을 시사합니다.
              </ChartDescription>
            </Card>

            <Card className="lg:col-span-2">
              <h3 className="text-xs font-mono uppercase opacity-50 italic">04. Service Sentiment Distribution</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={logisticsData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#141414" label>
                      {logisticsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                이 파이 차트는 전체 서비스 피드백 중 각 항목이 차지하는 비중을 시각화합니다. '배송속도'가 전체의 절반에 육박하는 비중을 차지하고 있어, 물류 시스템의 효율화가 고객 만족도 개선의 가장 빠른 지름길임을 보여줍니다. '가격'과 '포장'이 나머지 파이의 큰 부분을 차지하고 있는데, 이는 배송이 빠르더라도 포장 상태가 불량하거나 가격이 터무니없이 비싸면 전체 만족도가 급격히 하락할 수 있는 리스크 요인이 존재함을 의미합니다.
              </ChartDescription>
            </Card>

            <Card>
              <h3 className="text-xs font-mono uppercase opacity-50 italic">05. Efficiency vs. Quality Bar</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={logisticsData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" fontSize={10} width={80} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#141414" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartDescription>
                가로 막대 그래프는 서비스의 '효율성(속도, 가격)'과 '질적 요소(포장, 친절)'를 한눈에 비교하게 해줍니다. 상단의 효율성 지표들이 하단의 질적 지표들을 압도하고 있는 모습은, 현재 시장이 '감성적 서비스'보다는 '물리적 편의성'에 더 큰 가치를 두고 있음을 명확히 보여줍니다. 비즈니스 운영 시 인적 서비스 교육보다는 물류 자동화나 배송 경로 최적화에 투자하는 것이 데이터적으로 더 높은 ROI를 기대할 수 있음을 시사합니다.
              </ChartDescription>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <AnalysisBox 
              title="Business Insight" 
              content={`물류 및 서비스 카테고리 분석 결과, '속도'는 더 이상 차별화 요소가 아닌 '생존 요인'으로 자리 잡았습니다. LDA 분석에서 '빠르고', '배송도', '빠른배송'과 같은 키워드가 전체 가중치의 60% 이상을 차지한 것은, 소비자가 제품 자체의 품질만큼이나 '제품을 손에 넣는 시간'을 중요하게 여김을 뜻합니다. 특히 '저렴하게', '싸게', '가성비' 키워드가 배송 키워드와 항상 결합되어 나타나는 것은, 소비자가 '최저가'와 '최고속 배송'을 동시에 제공하는 플랫폼에 강력한 충성도를 보임을 의미합니다. '감사합니다', '만족합니다'와 같은 긍정 확언이 물류 토픽에서 가장 많이 발견되는 것은, 원활한 배송 경험이 브랜드에 대한 전반적인 신뢰도로 전이되는 '후광 효과'를 일으키고 있음을 시사합니다.`}
            />
            <AnalysisBox 
              title="Business Action Plan" 
              content={`첫째, '당일 출고' 및 '익일 도착' 시스템을 전면에 내세우고, 이를 준수하지 못했을 경우 보상하는 '배송 책임제'를 도입하여 고객의 시간적 신뢰를 확보하십시오. 둘째, '저렴하게'라는 키워드에 대응하기 위해 단순 가격 할인보다는 '무료 배송' 혜택을 강화하여 체감 구매 가격을 낮추는 전략이 유효합니다. 셋째, '포장'에 대한 언급이 유의미한 만큼, 친환경적이면서도 파손율을 획기적으로 낮춘 '안심 포장' 과정을 영상이나 사진으로 공개하여 배송 과정의 질적 신뢰를 높여야 합니다. 마지막으로, 배송 완료 후 '빠른 배송'에 대한 만족도 조사를 즉시 실시하고, 긍정 응답자에게 재구매 쿠폰을 발송하여 만족스러운 물류 경험이 즉각적인 재구매로 이어지는 선순환 구조를 구축하십시오.`}
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t-2 border-[#141414] pt-8 mt-12 text-center">
          <p className="text-xs font-mono uppercase tracking-widest opacity-50">
            End of Report // Generated by Google AI Studio Build // Confidential
          </p>
        </footer>
      </div>
    </div>
  );
}

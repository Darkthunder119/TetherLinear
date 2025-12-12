import { FC } from 'react';

import { ResponsiveBar } from '@nivo/bar';
import { ResponsivePie } from '@nivo/pie';

type ChartsProps = {
    className?: string;
    dataBar: Array<Record<string, string | number>>;
    dataPie: Array<{ id: string; label: string; value: number; color: string }>;
    indexBy?: string;
    /** height in px or any valid CSS unit (e.g. '400px', '50%') */
    height?: number | string;
};

const Charts: FC<ChartsProps> = (props) => {
    const { className, dataBar, dataPie, indexBy = 'country', height } = props;

    const containerStyle: React.CSSProperties = {
        height: typeof height === 'number' ? `${height}px` : (height ?? '360px'),
    };

    return (
        <div>
            <div className={className} style={containerStyle}>
                <ResponsiveBar
                    data={dataBar}
                    keys={Object.keys(dataBar[0]).filter((key) => key !== indexBy)}
                    indexBy="country"
                    labelSkipWidth={12}
                    labelSkipHeight={12}
                    legends={[
                        {
                            dataFrom: 'keys',
                            anchor: 'bottom-right',
                            direction: 'column',
                            translateX: 120,
                            itemsSpacing: 3,
                            itemWidth: 100,
                            itemHeight: 16,
                        },
                    ]}
                    axisBottom={{ legend: `country (indexBy)`, legendOffset: 32 }}
                    axisLeft={{ legend: 'food', legendOffset: -40 }}
                    margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
                />
            </div>
            <div className={className} style={containerStyle}>
                <ResponsivePie /* or Pie for fixed dimensions */
                    data={dataPie}
                    margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                    innerRadius={0.5}
                    padAngle={0.6}
                    cornerRadius={2}
                    activeOuterRadiusOffset={8}
                    arcLinkLabelsSkipAngle={10}
                    arcLinkLabelsTextColor="#333333"
                    arcLinkLabelsThickness={2}
                    arcLinkLabelsColor={{ from: 'color' }}
                    arcLabelsSkipAngle={10}
                    arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
                    legends={[
                        {
                            anchor: 'bottom-right',
                            direction: 'column',
                            itemWidth: 100,
                            itemHeight: 18,
                            symbolShape: 'circle',
                            itemsSpacing: 3,
                        },
                    ]}
                />
            </div>
        </div>
    );
};

export default Charts;

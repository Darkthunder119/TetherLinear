import { FC } from 'react';

import { ResponsiveBar } from '@nivo/bar';

type ChartsProps = {
    className?: string;
    data: Array<Record<string, string | number>>;
    indexBy?: string;
    /** height in px or any valid CSS unit (e.g. '400px', '50%') */
    height?: number | string;
};

const Charts: FC<ChartsProps> = (props) => {
    const { className, data, indexBy = 'country', height } = props;

    const containerStyle: React.CSSProperties = {
        height: typeof height === 'number' ? `${height}px` : (height ?? '360px'),
    };

    return (
        <div className={className} style={containerStyle}>
            <ResponsiveBar
                data={data}
                keys={Object.keys(data[0]).filter((key) => key !== indexBy)}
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
    );
};

export default Charts;

import { useQuery } from 'urql';

import Charts from '@/components/Charts/Charts';
import { HelloDocument } from '@/lib/graphql/generated/graphql';

const Dashboard = () => {
    const [result] = useQuery({
        query: HelloDocument,
        variables: { name: 'Rick' },
    });

    return (
        <div className="flex flex-col">
            <h1 className="text-tetherBlue text-xl px-6 pt-6">Dashboard</h1>
            <h2 className="text-shadesDarkMetal text-l px-6">{result.data?.hello}</h2>
            <h2 className="text-shadesDarkMetal text-l px-6">{new Date().toDateString()}</h2>
            <Charts
                dataPie={[
                    {
                        id: 'php',
                        label: 'php',
                        value: 526,
                        color: 'hsl(55, 70%, 50%)',
                    },
                    {
                        id: 'lisp',
                        label: 'lisp',
                        value: 463,
                        color: 'hsl(26, 70%, 50%)',
                    },
                    {
                        id: 'java',
                        label: 'java',
                        value: 165,
                        color: 'hsl(244, 70%, 50%)',
                    },
                    {
                        id: 'make',
                        label: 'make',
                        value: 320,
                        color: 'hsl(234, 70%, 50%)',
                    },
                    {
                        id: 'scala',
                        label: 'scala',
                        value: 408,
                        color: 'hsl(112, 70%, 50%)',
                    },
                ]}
                dataBar={[
                    {
                        'country': 'AD',
                        'hot dog': 135,
                        'burger': 20,
                        'sandwich': 134,
                        'kebab': 25,
                        'fries': 66,
                        'donut': 170,
                    },
                    {
                        'country': 'AE',
                        'hot dog': 135,
                        'burger': 41,
                        'sandwich': 79,
                        'kebab': 1,
                        'fries': 79,
                        'donut': 168,
                    },
                    {
                        'country': 'AF',
                        'hot dog': 131,
                        'burger': 61,
                        'sandwich': 86,
                        'kebab': 10,
                        'fries': 126,
                        'donut': 62,
                    },
                    {
                        'country': 'AG',
                        'hot dog': 58,
                        'burger': 128,
                        'sandwich': 145,
                        'kebab': 37,
                        'fries': 3,
                        'donut': 9,
                    },
                    {
                        'country': 'AI',
                        'hot dog': 53,
                        'burger': 95,
                        'sandwich': 36,
                        'kebab': 47,
                        'fries': 55,
                        'donut': 25,
                    },
                    {
                        'country': 'AL',
                        'hot dog': 106,
                        'burger': 24,
                        'sandwich': 32,
                        'kebab': 176,
                        'fries': 93,
                        'donut': 32,
                    },
                    {
                        'country': 'AM',
                        'hot dog': 35,
                        'burger': 3,
                        'sandwich': 68,
                        'kebab': 160,
                        'fries': 104,
                        'donut': 105,
                    },
                ]}
            />
        </div>
    );
};

export default Dashboard;

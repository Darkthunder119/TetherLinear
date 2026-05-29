import Charts from '@/components/Charts/Charts';

const Dashboard = () => (
    <div className="flex flex-col">
        <h1 className="text-tetherBlue text-xl px-6 pt-6">Dashboard</h1>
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
            ]}
        />
    </div>
);

export default Dashboard;

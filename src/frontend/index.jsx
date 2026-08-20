import React from 'react';
import ForgeReconciler, {Text} from '@forge/react';

const App = () => {
    return (
        <Text>IFrame render</Text>
    );
};

ForgeReconciler.render(
    <React.StrictMode>
        <App/>
    </React.StrictMode>
);

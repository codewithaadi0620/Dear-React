  
  
  const parent=React.createElement('div',
    {id:'parent'},
    [React.createElement('div',
        {id:'child'},
        [React.createElement('h1',{},"Aditya Bhardwaj"),React.createElement('h2',{},"Komal Bhardwaj")]
    )],
    [React.createElement('div',
        {id:'child2'},
        [React.createElement('h1',{},"Aditya Bhardwaj"),React.createElement('h2',{},"Komal Bhardwaj")]
    )], 
);
  
    const root=ReactDOM.createRoot(document.getElementById('root'));
    root.render(parent);
    
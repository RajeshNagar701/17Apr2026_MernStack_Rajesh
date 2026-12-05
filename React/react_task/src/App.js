
import Class_component from './Component/Class_component';
import Func_component from './Component/Func_component'
import Css_React from './css/Css_React';
import All_Hooks from './Hooks/All_Hooks';
import React_jsx from './Jsx/React_jsx';
import About from './Layout/About';
import Home from './Layout/Home';
import Class_life from './Life_cycle/Class/Class_life';
import Func_life from './Life_cycle/Func/Func_life';
import Module_css from './Module_css/Module_css';
import Mui from './MUI/Mui';
import Props_main from './Props/Props_main';
import React_bootstrap from './React_bootstrap/React_bootstrap';
import LApp from './Routing_src/LApp';
import Sass_css from './Sass_css/Sass_css';
import State_class from './State/Class/State_class';
import State_func from './State/Func/State_func';
import Styled_component from './Styled_component/Styled_component';
import Props_drilling from './useContext/Props_drilling/Props_drilling';
import Use_context from './useContext/Use_context';

import Main_lazy from './Lazy_suspense/Main_lazy';
import React_useCallback from './React_useCallback/React_useCallback';
import React_memo from './React_Memo/React_memo';
import UseReducer from './UseReducer/UseReducer';
import UseRef from './useRef/UseRef';
import UseRef1 from './useRef/UseRef1';

function App() {
  return (
    <div>

      {
        //1) component type
        // <Func_component/>
        // <Class_component/>

        //2) jsx & css
        //<React_jsx/>

        //3) Layout
        //<Home/>
        //<About/>

        //4) Props
        //<Props_main/>

        //5)css
        //<Css_React/>
        //<h1 className='biggreen'>Class conflict</h1>

        //6)<Module_css/>
        //<Sass_css/>

        //7) Readyment Component React-bootstrap, MUI 
        //<React_bootstrap/>
        //<Mui/>
        //<Styled_component/>

        //=============================================================
        //8) Routing  
        //<LApp/>

        //9) Hooks
        //<All_Hooks/>

        //10) state
        //<State_func/>
        //<State_class/>

        //11) Lifecycle
        //<Class_life/>
        //<Func_life/>

        //12} useContext / Props Drilling
        //<Props_drilling/>
        //<Use_context/>

        //<Main_lazy/>
        
        //<React_useCallback/>
        //<React_memo/>
        //<UseRef/>
        <UseRef1/>

       //<UseReducer/>
     }

        
      
      
    
    </div>
  );
}

export default App;

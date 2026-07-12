import React, { Component, useReducer } from 'react';
import logo from './logo.svg';
import './App.css';
import Greet from './componets/5-Greet-functional-component';
import Welcome from './componets/6-Welcome-class-component';
import Hello from './componets/8-Hello-jsx';
import WelcomeProps from './componets/9-welcome-props';
import GreetProps from './componets/9-greet-props';
import Message from './componets/10-Message-state';
import Counter from './componets/11-setState-Counter';
import GreetDestructor from './componets/12-Destructuring-props-state-greet';
import WelcomeDest from './componets/12-Destucturing-props-state-welcome';
import FunctionClick from './componets/13-eventhandling-functionClick';
import ClassClick from './componets/13-classClick';
import EventBind from './componets/14-eventBind';
import ParentComponent from './componets/15-parentComponet';
import UserGreeting from './componets/16-UserGreeting';
import NameList from './componets/17-ListRendering';
import NameListKey from './componets/18-Listandkeys';
import NameLists from './componets/19-NameList';
import Stylecss from './componets/20-stylecss'
import Inline from './componets/20-inline';
import styles from './appStyles.module.css';
import Form from './componets/21-Form'
import LifeCycleA from './componets/23-LifecycleA';
import LifecycleC from './componets/24-LifeCyleUpdate';
import './appstyles.css';
import Framgment from './componets/25-Fragment';
import Table from './componets/25-table';
import PureComp from './componets/26-PureComp';
import ParentComp from './componets/26-ParentComp';
import RefDemo from './componets/28-Ref';
import FocusInput from './componets/29-focusInput';
import ParentInput from './componets/30-parentinput';
import PortalDemo from './componets/31-PortalDemo';
import Hero from './componets/32-Hero';
import ErrorBoundary from './componets/32-Error';
import ClickCounter from './componets/33-ClickCounter';
import HoverCounter from './componets/33-HoverCounter';
import ClickCounterTwo from './componets/36-ClickCounterTwo';
import HoverCounterTwo from './componets/36-HoverCounterTwo';
import User from './componets/37-user';
import CounterTwo from './componets/37-Counter';
import CompC from './componets/39-CompC';
import { UserProvider } from './componets/39-context';
import PostList from './componets/42-postList';
import PostForm from './componets/43-PostForm';
import HooksCounter from './componets/Hooks/Hook-2-classCounter-useState';
import HookCounter2 from './componets/Hooks/Hook-2-HookCounter-useState';
import HookCounter3 from './componets/Hooks/Hook-3-HookCouterTwo-previous-state';
import HookCounter4 from './componets/Hooks/Hook-4-HookCouterThree-useState-object';
import HookCounter5 from './componets/Hooks/Hook-5-HookCounterFour-useState-array';
import UserEfferctCounter from './componets/Hooks/Hook-7-8-useEffect-after-render';
import HookMmouse from './componets/Hooks/Hook-9-Run-effect-once-Mmouse';
import MauseContainer from './componets/Hooks/Hook-10-use-Effect-cleanup-MauseContainer';
import IntervalHookCounter from './componets/Hooks/Hook-11-useEffect-with-incorrect-dependency-intervalHookCounter';
import DataFetching from './componets/Hooks/Hook-12-13-14-DataFetching';
import HCompC from './componets/Hooks/Hook-15-16-17-context-CompoC';
import CounterOne from './componets/Hooks/Hooks-18-19-Reducer-CouterOne';
import CounterTwoH from './componets/Hooks/Hooks-20-Reducer-CounterTwoHook';
import CounterThree from './componets/Hooks/Hooks-21-Reducer-CounterThree';
import ReducerComponentA from './componets/Hooks/Hooks-22-ReducerComponentA'
import ReducerComponentB from './componets/Hooks/Hooks-22-ReducerComponentB'
import ReducerComponentC from './componets/Hooks/Hooks-22-ReducerComponentC'
import ReducerParent from './componets/Hooks/Hooks-22-ReducerParent';
import DataFetchingOne from './componets/Hooks/Hooks-23-ReducerDataFetching';
import DataFetchingTwo from './componets/Hooks/Hooks-24-ReducerDataFetchingTwo';
import HooksCounterMemo from './componets/Hooks/Hooks-27-HooksCounter';
import FocusInput1 from './componets/29-focusInput';
import ClasseTimer from './componets/Hooks/hooks-29-ClasseTimer';
import HookTimer from './componets/Hooks/Hooks-29-HookTimer';

import DocTitleOne from './componets/Hooks/Hooks-31-DocTitleOne';
import DocTitleTwo from './componets/Hooks/Hooks-31-DocTitleTwo';



export const UserContext = React.createContext()
export const ChannelContext = React.createContext()

class App extends Component {
  render() {
    return (

      <div className="App">
        {/* <Greet/>
        <Welcome/>
        <Hello/>  */}
        {/* <GreetProps name = "Bruce" heroName = "BatMan">
          <p> This is children props</p>
        </GreetProps>
        <GreetProps name = "Bruce" heroName = "BatMan">
          <button>Action</button>
        </GreetProps>
        <GreetProps name = "Diana" heroName = "Wonder Woman"/>
        <WelcomeProps name = "Bruce" heroName = "BatMan" />
        <WelcomeProps  name = "Clark" heroName = "SuperMan" />
        <WelcomeProps  name = "Diana" heroName = "Wonder Woman" />  */}
        {/* <Message/> */}
        {/* <Counter/> */}
        {/* <WelcomeDest name = "Bruce" heroName = "BatMan"/>
        <GreetDestructor name = "Bruce" heroName = "BatMan"/> */}
        {/* <FunctionClick/>
        <ClassClick/>  */}
        {/* <EventBind/> */}
        {/* <ParentComponent/> */}
        {/* <UserGreeting/>  */}
        {/* <NameList/> */}
        {/* <NameListKey/>  */}
        {/* <Stylecss primary = {true}/> */}
        {/* <Inline/> */}
        {/* <h1 className = {styles.success}>Success</h1>
        <h1 className = "error">Error</h1> */}
        {/* <Form/>  */}
        {/* <LifecycleA/> */}
        {/* <LifecycleC/> */}
        {/* <Framgment/> */}
        { /* <Table/>  */}
        {/* <ParentComp/> 
        <PureComp/> */}
        {/* <RefDemo/>  */}
        {/* <FocusInput/> */}
        {/* <ParentInput/> */}
        {/* <PortalDemo />  */}
        {/* <ErrorBoundary>
        <Hero heroName="Bataman"> </Hero>
        </ErrorBoundary>
        <ErrorBoundary>  
        <Hero heroName="Superman"></Hero>
        </ErrorBoundary>
        <ErrorBoundary>
        <Hero heroName="Joker"></Hero>
        </ErrorBoundary>
        */}
        {/* <ClickCounter/>
        <HoverCounter/> */}
        {/* <ClickCounter name = "Wishwas"/>
        <HoverCounter name = "viswas"/> */}
        {/* <ClickCounterTwo/>  
        <HoverCounterTwo/>
        <User render = {(isLoggedIn)=> isLoggedIn ? "Viswas" : "Guest"}/>  */}
        {/* <CounterTwo render = {(count, incrementCount) => <ClickCounterTwo count = {count} incrementCount = {incrementCount}/>}/>
        <CounterTwo render = {(count, incrementCount) => <HoverCounterTwo count = {count} incrementCount = {incrementCount}/>}/>
        */}
        {/* <UserProvider value = "Viswas">
          <CompC/>
        </UserProvider>  */}
        {/* <PostList/> */}
        {/* <PostForm/>  */}
        {/* <HooksCounter/>
        <HookCounter2/> */}
        {/* <HookCounter3/> */}
        {/* <HookCounter4/> */}
        {/* <HookCounter5/> */}
        {/* <UserEfferctCounter/> */}
        {/* <MauseContainer/> */}
        {/* <HookMmouse/> */}
        {/* <IntervalHookCounter/> */}
        {/* <DataFetching/> */}
        {/* <UserContext.Provider value={'Viswas'}>
        <ChannelContext.Provider value={'CodeEvolution'}>
                <HCompC/>
        </ChannelContext.Provider> 
        </UserContext.Provider>
        */}
        {/* <CounterOne/> */}
        {/* <CounterTwoH/> */}
        {/* <CounterThree/> */}
        {/* <ReducerParent/> */}
        {/* <ReducerComponentA/>
        <ReducerComponentB/>
        <ReducerComponentC/> */}
        {/* <DataFetchingOne/> */}
        {/* <DataFetchingTwo/> 
          */}
        {/* <HooksCounterMemo/> */}
        {/* <FocusInput1/>  */}
        {/* <HookTimer />
          <ClasseTimer />}  */}

        <DocTitleTwo />
        <DocTitleOne />
      </div>
    )
  }

}

export default App;

import React, { Component,useReducer } from 'react';
import logo from './logo.svg';
import './App.css';
import Greet from './componets/Greet';
import Welcome from './componets/Welcome';
import Message from './componets/Message';
import Hello from './Hello';
import Counter from './componets/Counter';
import FunctionClick from './componets/functionClick';
import ClassClick from './componets/classClick';
import EventBind from './componets/eventBind';
import ParentComponent from './componets/parentComponet';
import UserGreeting from './componets/16UserGreeting';
import NameList from './componets/17ListRendering';
import NameLists from './componets/19NameList';
import Stylecss from './componets/20stylecss'
import Inline from './componets/20inline';
import styles from './appStyles.module.css';
import Form from './componets/21Form'
import LifeCycleA from './componets/23LifecycleA';
import LifecycleC from './componets/24LifeCyleUpdate';
import './appstyles.css';
import Framgment from './componets/25Fragment';
import Table from './componets/25table';
import PureComp from './componets/26PureComp';
import ParentComp from './componets/ParentComp';
import  RefDemo from './componets/28Ref';
import FocusInput from './componets/29focusInput';
import ParentInput from './componets/30parentinput';
import PortalDemo from './componets/31PortalDemo';
import Hero from './componets/32Hero';
import ErrorBoundary from './componets/32Error';
import ClickCounter from './componets/33ClickCounter';
import HoverCounter from './componets/33HoverCounter';
import ClickCounterTwo from './componets/ClickCounterTwo';
import HoverCounterTwo from './componets/HoverCounterTwo';
import User from './componets/37user';
import CounterTwo from './componets/37Counter';
import CompC from './componets/CompC';
import { UserProvider } from './componets/context';
import HooksCounter from './componets/HooksCounter';
import HookCounter2 from './componets/HookCounter2';
import HookCounter3 from './componets/HookCounter3';
import HookCounter4 from './componets/HookCounter4';
import HookCounter5 from './componets/HookCounter5';
import UserEfferctCounter from './componets/UserEfferctCounter';
import HookMmouse from './componets/HookMmouse';
import MauseContainer from './componets/MauseContainer';
import IntervalHookCounter from './componets/intervalHookCounter';
import DataFetching from './componets/DataFetching';
import HCompC from './componets/HookCompoC';
import CounterOne from './componets/CouterOne';
import CounterTwoH from './componets/CounterTwoHook';
import CounterThree from './componets/CounterThree';
import ReducerComponentA from './componets/ReducerComponentA'
import ReducerComponentB from './componets/ReducerComponentB'
import ReducerComponentC from './componets/ReducerComponentC'
import ReducerParent from './componets/ReducerParent';
import DataFetchingOne from './componets/ReducerDataFetching';
import HooksCounterMemo from './componets/27HooksCounter';
import FocusInput1 from './componets/29focusInput';
import ClasseTimer from './componets/ClasseTimer';
import HookTimer from './componets/HookTimer';
import DocTitleOne from './componets/DocTitleOne';
import DocTitleTwo from './componets/DocTitleTwo';


export const UserContext = React.createContext()
export const ChannelContext = React.createContext()

class App extends Component {
  render() {
    return (

      <div className="App">
        <DocTitleTwo/>
        <DocTitleOne/>
        {/* <HookTimer/> */}
        {/* <ClasseTimer/>
        <FocusInput1/> */}
        {/* <HooksCounterMemo/> */}
        {/* <DataFetchingOne/> */}
        {/* <ReducerParent/> */}
        {/* <ReducerComponentA/>
        <ReducerComponentB/>
        <ReducerComponentC/> */}
        {/* <CounterThree/> */}
        {/* <CounterTwoH/> */}
        {/* <CounterOne/> */}
        {/* <UserContext.Provider value={'Viswas'}>
          <ChannelContext.Provider value={'CodeEvolution'}>
                <HCompC/>
          </ChannelContext.Provider>
           
        </UserContext.Provider> */}
      
        {/* <DataFetching/> */}
        
        {/* <IntervalHookCounter/> */}
        {/* <MauseContainer/> */}
        {/* <HookMmouse/> */}
        {/* <UserEfferctCounter/> */}
          {/* <HookCounter5/> */}

        {/* <HookCounter4/> */}
        {/* <HookCounter3/> */}
          {/* <HooksCounter/>
          <HookCounter2/> */}
        {/* <UserProvider value = "Viswas">
          <CompC/>
        </UserProvider> */}
{/* 
          <UserProvider value = "Viswas">
          <CompC/>
        </UserProvider> */}
        {/* <CounterTwo render = {(count, incrementCount) => <ClickCounterTwo count = {count} incrementCount = {incrementCount}/>}/>
       
         <CounterTwo render = {(count, incrementCount) => <HoverCounterTwo count = {count} incrementCount = {incrementCount}/>}/> */}
       
        {/* <ClickCounterTwo/>  
        <HoverCounterTwo/>
        <User render = {(isLoggedIn)=> isLoggedIn ? "Viswas" : "Guest"}/> */}

        {/* <ClickCounter name = "Wishwas"/>
        <HoverCounter/> */}
        {/* <ErrorBoundary>
        <Hero heroName="Bataman"> </Hero>
        </ErrorBoundary>
        <ErrorBoundary>  
        <Hero heroName="Superman"></Hero>
        </ErrorBoundary>
        <ErrorBoundary>
        <Hero heroName="Joker"></Hero>
        </ErrorBoundary> */}
        {/* <PortalDemo /> */}
        {/* <ParentInput/> */}
        {/* <FocusInput/> */}
        {/* <RefDemo/> */}
        {/* <ParentComp/> */}
        {/* <Table/> */}
        {/* <Framgment/> */}
        {/* <LifecycleC/> */}
        {/* <LifecycleC/> */}
        {/* <h1 className = {styles.success}>Success</h1>
        <h1 className = "error">Error</h1>
        <Inline/> */}

        {/* <Form/> */}
        {/* <Stylecss primary = {true}/> */}
        {/* <NameLists/> */}
        {/* <UserGreeting/>  */}
        {/* <ParentComponent/> */}
        {/* <FunctionClick/>
        <ClassClick/> */}

        {/* <EventBind/> */}
        {/* <Counter/> */}

        {/* <Message/> */}
        {/* <Welcome name = "Bruce" heroName = "BatMan" />
        <Greet name = "Bruce" heroName = "BatMan"/> */}
        {/* <Welcome name = "Bruce" heroName = "BatMan"/> */}
        {/* <Greet name = "Bruce" heroName = "BatMan">
          <p> This is children props</p>
        </Greet>
        <Greet name = "Clark" heroName = "SuperMan">
          <button>Action</button>
        </Greet>
        <Greet name = "Diana" heroName = "Wonder Woman"></Greet>
        <Welcome name = "Bruce" heroName = "BatMan" />
        <Welcome  name = "Clark" heroName = "SuperMan" />
        <Welcome  name = "Diana" heroName = "Wonder Woman" /> */}
        {/* <Hello/> */}
      </div>
    )
  }
  
}

export default App;

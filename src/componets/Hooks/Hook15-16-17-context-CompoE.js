import React , {useContext} from "react";
import ComponentF from "./Hook-15-16-17-context-CompoF";
import { UserContext,ChannelContext } from "../../App";

function ComponentE(){

   const user = useContext(UserContext)
   const channel = useContext(ChannelContext)

    return (
        <div>
           {user} - {channel}
        </div>
    )
}


export default ComponentE;
import {ReactNode, createContext, useContext, useState} from "react"
import {IPet, IPets, ITodo} from "../../interfaces";
import {supabase} from "../../utils/supabase";
import AuthProvider from "./AuthProvider";

interface IPetContext{
    insertPet:()=>Promise<void>,
    pets:IPet[],
    getPet:()=>Promise<void>
    pet:IPet
}

const MyContext = createContext<IPetContext|undefined>(undefined)

const MyPetContextProvider= ({children}:{children:React.ReactNode})=>{
    const [pets,setPets]=useState<IPet[]>([]);
    const [pet,setPet]=useState<IPet>(null)
    const getPet = async () => {
        try {
            const { data: data, error } = await supabase.from('pets').select();

            if (error) {
                console.error('Error fetching pets:', error.message);
                return;
            }

            if (data && data.length > 0) {
                setPet(data[0]);
            }
        } catch (error) {
            console.error('Error fetching todos:', error.message);
        }
    };
    const insertPet=async()=>{
        try{
            const {data:newPet,error}=await supabase.from('pets').insert({
                pet:"dodo",
                emotional_score:70,
            }).select();
            if (error) {
                console.error('Error fetching todos:', error.message);
                return;
            }
            console.log(newPet);
            if (newPet && newPet.length > 0) {
                setPets((prevPets)=>[...prevPets,newPet[0]]);
            }
        }
        catch(error){
            console.error('Error fetching todos:', error.message);
        }
    }

    return (
        <MyContext.Provider value={{insertPet,pets,getPet,pet}}>
            {children}
        </MyContext.Provider>
    )
}

const useMyPetContext=()=> {
    const context = useContext(MyContext);
    if (!context) {
        throw new Error("useMyContext must be used within a provider");
    }
    return context;
};
export{MyPetContextProvider, useMyPetContext}
export default MyPetContextProvider;
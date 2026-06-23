import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import DeputadosService from "../infra/services/deputadosService";
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';


export default function DeputadoInfo() {

    const {id} = useLocalSearchParams();
    const [deputado,setDeputado] =  useState<any>()

    useEffect(() => {

        const deputadosService = new DeputadosService();

        async function getDeputadoById() {
            try{
                const response = await deputadosService.getDeputadoById(Number(id));
                setDeputado(response);
            }catch(error){
                console.error('Erro ao buscar deputado:', error);
                throw error;
            }
        }
        getDeputadoById();
    }, [id])


    return (
        <View>
            <Text>{deputado?.nome}</Text>
            <Text>{deputado?.partido}</Text>
            <Text>{deputado?.uf}</Text>
        </View>
    )


}
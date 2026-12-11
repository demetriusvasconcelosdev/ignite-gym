import AsyncStorage from "@react-native-async-storage/async-storage";
import { createUseList } from "../application/useList";
export const useList = createUseList(AsyncStorage);

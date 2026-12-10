import { Client, Account, Avatars, Databases, TablesDB } from 'react-native-appwrite'

export const client = new Client()
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
  .setPlatform('dev.majbor.majbor')

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)
export const tables = new TablesDB(client)
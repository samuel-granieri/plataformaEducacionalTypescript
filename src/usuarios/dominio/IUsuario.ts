import {UsuarioRole} from './EnumUsuario'

export interface IUsuario{
    nome: string;
    email: string;
    dataInscricao: Date;
    role: UsuarioRole

    getName(): string

    getEmail(): string

    getDataInscricao(): Date

    getRole(): UsuarioRole
}

import type {IUsuario} from './IUsuario'
import { UsuarioRole} from './EnumUsuario'

export class Usuario implements IUsuario{

  constructor(
        public nome: string, 
        public email: string,
        public readonly dataInscricao: Date, 
        public role: UsuarioRole
    ) {}

  getName(): string {
    return this.nome;
  }

  getEmail(): string {
    return this.email;
  }

  getDataInscricao(): Date {
    return this.dataInscricao;
  }

  getRole(): UsuarioRole{
    return this.role
  }

}

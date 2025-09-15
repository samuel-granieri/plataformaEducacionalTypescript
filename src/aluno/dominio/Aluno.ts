
import { Usuario } from '../../usuarios/dominio/Usuario';
import { UsuarioRole } from '../../usuarios/dominio/EnumUsuario'

export class Aluno extends Usuario{

  constructor(
        nome: string, 
        email: string,
        readonly dataInscricao: Date, 
        role: UsuarioRole,
        public progresso: number,
        public idCurso: string
    ) {
        super(nome, email, dataInscricao, role)
    }

    getProgresso(): number {
        return this.progresso;
    }

    setIncriscaoCurso(curso: string): boolean{
        if(curso){
            this.idCurso = curso
            return true
        }else{
            return false
        }

    }

  

}
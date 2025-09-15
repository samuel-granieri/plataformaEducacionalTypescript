
import { Usuario } from '../../usuarios/dominio/Usuario';
import { UsuarioRole } from '../../usuarios/dominio/EnumUsuario'

export class Instrutor extends Usuario{

  constructor(
        nome: string, 
        email: string,
        readonly dataInscricao: Date, 
        role: UsuarioRole,
        public nomeCurso: string,
        public cursoCompleto: string
    ) {
        super(nome, email, dataInscricao, role)
    }

    getCurso(): string {
        return this.cursoCompleto;
    }

    setNovoCurso(curso: string): string{
        if(curso){
            this.nomeCurso = curso
            return "Segue aqui o novo curso"
        }else{
            return "Nunhum curso encontrado para este instrutor"
        }

    }

  

}
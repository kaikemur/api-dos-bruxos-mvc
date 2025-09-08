import dados from "../models/dados.js";
const { pocoes } = dados;

const getALLPocoes = (req,res)=>{
    let resultado = pocoes;

    res.status(200).json({
        total:resultado.length,
        data:resultado
    })
}
const getIDPocoes =(req,res) =>{
    const id = parseInt(req.params.id);

    const pocao=pocoes.find(p => p.id === id);

    if (pocoes){
        res.status(200).json(pocao);
    }else{
        res.status(404).json ({
            mensagen:"poção não encontrado"
        })
    }
}

export {getALLPocoes,getIDPocoes};
import { db } from "../database/connection.database";
import { IProduto } from "../models/produto.model";
import { ResultSetHeader } from "mysql2/promise";

export class ProdutoRepository {
    async findAll(): Promise<IProduto[]> {
        const [rows] = await db.execute<IProduto[]>('select * from produtos;');
        return rows;
    }

    async findById(id: number): Promise<IProduto | undefined> {
        const [rows] = await db.execute<IProduto[]>('select * from produtos where idProduto = ?;', [id]);
        return rows[0];
    }

    async create(dados: Omit<IProduto, 'id' | 'dataCad'>): Promise<ResultSetHeader> {
        const sql = 'insert into produtos (nomeProd, valor, idCategoria, imagem) values (?, ?, ?, ?);';
        const values = [dados.nomeProd, dados.valor, dados.idCategoria, dados.imagem];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async update(id: number, dados: Omit<IProduto, 'id' | 'dataCad'>): Promise<ResultSetHeader> {
        const sql = 'update produtos set nomeProd=?, valor=?, idCategoria=?, imagem=? where idProduto=?;';
        const values = [dados.nomeProd, dados.valor, dados.idCategoria, dados.imagem, id];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async delete(id: number): Promise<ResultSetHeader> {
        const [rows] = await db.execute<ResultSetHeader>('delete from produtos where idProduto = ?;', [id]);
        return rows;
    }
};

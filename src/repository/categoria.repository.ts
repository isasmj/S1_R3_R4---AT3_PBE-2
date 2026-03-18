import { db } from "../database/connection.database";
import { ICategoria } from "../models/categoria.model";
import { ResultSetHeader } from "mysql2/promise";

export class CategoriaRepository {

    async findAll(): Promise<ICategoria[]> {
        const [rows] = await db.execute<ICategoria[]>(
            'select * from categorias'
        );
        return rows;
    }

    async findById(id: number): Promise<ICategoria | undefined> {
        const sql = 'select * from categorias where idCategoria = ?;';
        const [rows] = await db.execute<ICategoria[]>(sql, [id]);
        return rows[0];
    }

    async create(dados: Omit<ICategoria, 'id'>): Promise<ResultSetHeader> {
        const sql = 'insert into categorias (descricao) values (?);';
        const values = [dados.descricao];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async update(id: number, dados: Omit<ICategoria, 'id'>): Promise<ResultSetHeader> {
        const sql = 'update categorias set descricao=? where idCategoria=?;';
        const values = [dados.descricao, id];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async delete(id: number): Promise<ResultSetHeader> {
        const sql = 'delete from categorias where idCategoria = ?;';
        const [rows] = await db.execute<ResultSetHeader>(sql, [id]);
        return rows;
    }
};

import { db } from "../database/connection.database";
import { ICliente, Cliente } from "../models/cliente.model";
import { ResultSetHeader } from "mysql2/promise";

export class ClienteRepository {

    async findAll(): Promise<ICliente[]> {
        const [rows] = await db.execute<ICliente[]>('select * from clientes;');
        return rows;
    }

    async findById(id: number): Promise<ICliente | undefined> {
        const [rows] = await db.execute<ICliente[]>('select * from clientes where idCliente = ?;', [id]);
        return rows[0];
    }

    async create(dados: Cliente): Promise<ResultSetHeader> {
        const sql = 'insert into clientes (nome, email, telefone, cpf) values (?, ?, ?, ?);';
        const values = [dados.nome, dados.email, dados.telefone, dados.cpf];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }


    async update(id: number, dados: Cliente): Promise<ResultSetHeader> {
        const sql = 'update clientes set nome=?, email=?, telefone=?, cpf=? where idCliente=?;';
        const values = [dados.nome, dados.email, dados.telefone, dados.cpf, id];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async delete(id: number): Promise<ResultSetHeader> {
        const [rows] = await db.execute<ResultSetHeader>('delete from clientes where idCliente = ?;', [id]);
        return rows;
    }

};

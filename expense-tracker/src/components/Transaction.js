import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

const Transaction = ({ transaction }) => {
    const {deleteTransaction} = useContext(GlobalContext);

    const sign = transaction.amount < 0 ? '-' : '+';

    return (
        <ul>
            <li className={transaction.amount < 0 ? 'minus' : 'plus'}>
                {transaction.text} <span>$ {sign}{Math.abs(transaction.amount)}</span>
                <button className='delete-btn' onClick={(id) => {deleteTransaction(transaction.id)}}>x</button>
            </li>
        </ul>
    )
}

export default Transaction
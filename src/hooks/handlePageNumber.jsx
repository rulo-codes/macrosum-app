export function handlePageNumber(value, pageNumber, searchMax, searchTotal){
    const page_control = value;
    const page_next = Number(pageNumber) + 1;
    const page_prev = Number(pageNumber) - 1;
    const page_start = 0;
    const page_last = Number(searchTotal) / Number(searchMax);
    const page_last_trunc = Number.isInteger(page_last) ? page_last : Math.trunc(page_last) + 1; 

    if(page_control === 'next'){
        return page_next;
    }else if(page_control === 'next-last'){
        return page_last_trunc;
    }else if(page_control === 'prev-start'){
        return page_start;
    }else{
        return page_prev;
    }
}
/* eslint-disable react/prop-types */

// eslint-disable-next-line no-unused-vars
const Playr = ({setActive, active}) => {
    return (
        <div>
            <br />
            <div className="flex justify-end">
            <button onClick={()=>setActive('available')} className="btn btn-active btn-neutral">Neutral</button>
            <button onClick={()=>setActive('select')} className="btn btn-active btn-primary">Primary</button>
            </div>
        </div>
    );
};

export default Playr;
import SectionTitle from "../components/SectionTitle";
import usePayment from "../customHook/usePayment";


const PaymentHistory = () => {
    const [payments]=usePayment()
    return (
        <div>
            <SectionTitle heading={'PAYMENT HISTORY'} subHeading={'At a Glance!'}></SectionTitle>
            <h2>Payment History : {payments.length}</h2>
            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>Serial No</th>
        <th>Email</th>
        <th>Category</th>
        <th>TotalPrice</th>
        <th>PaymentDate</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
    {
        payments.map((payment,index)=>  <tr className="hover" key={payment._id}>
        <th>{index+1}</th>
        <td>{payment?.email}</td>
        <td>{payment?.category}</td>
        <td>{payment?.price}</td>
        <td>{payment?.date}</td>
      </tr>)
    }
    
    </tbody>
  </table>
</div>
        </div>
    );
};

export default PaymentHistory;
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Column, TreeTable } from './primereact-components/primeImport';
import { useNavigate } from 'react-router-dom';

interface Department {
  DeptId: number;
  CorId: number;
  BranchId: number;
  DeptName: string;
  DeptCode: string;
  DeptHead: string;
  DeptStatus: boolean;
}

interface Branch {
  BranchId: number;
  CorId: number;
  Location: string;
  Contact: string;
  Departments: Department[];
}

interface Corporate {
  CorId: number;
  CorName: string;
  MobNo: string;
  CorAddress: string;
  Branches: Branch[];
  Departments: Department[];
}

interface TreeNodeData {
  name: string;
  mobNo: string;
  address: string;
}

interface TreeNode<T> {
  key: string;
  data: T;
  children?: TreeNode<T>[];
}

const CorporateTreeTable = () => {
  const [nodes, setNodes] = useState<TreeNode<TreeNodeData>[]>([]);
  const [expandedKeys, setExpandedKeys] = useState<{ [key: string]: boolean }>({});
  // const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post('http://localhost:5130/Corporate_GetAll', { CorId: 0 });
        const corporates: Corporate[] = response.data.Data.V_CorporateView;

        const treeData: TreeNode<TreeNodeData>[] = corporates.map(corp => ({
          key: corp.CorId.toString(),
          data: {
            id:corp.CorId,
            name: corp.CorName,
            mobNo: corp.MobNo,
            address: corp.CorAddress
          },
          children: corp.Branches.map(branch => ({
            key: branch.BranchId.toString(),
            data: {
              location: branch.Location,
              contact: branch.Contact

            }
            
          }))
        }));

        setNodes(treeData);

        // Expand all nodes by default
        const expanded: { [key: string]: boolean } = {};
        treeData.forEach(node => {
          if (node.children && node.children.length > 0) {
            expanded[node.key] = true;
          }
        });
        setExpandedKeys(expanded);

      } catch (error) {
        console.error('Error fetching corporate data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Corporate List</h2>
     
      <div className="Table-container">
        <div className="card" style={{ minWidth: '50rem' }}>
          <TreeTable
            value={nodes}
            expandedKeys={expandedKeys}
            onToggle={(e) => setExpandedKeys(e.value)}
            tableStyle={{ minWidth: '10rem' }}
            paginator
            rows={5}
            // rowsPerPageOptions={[5, 10, 15, 20, 25]}
          >
            <Column field="id" header="Id" expander />
            <Column field="name" header="Corporate Name"/>
            <Column field="mobNo" header="Corporate Mobile" />
            <Column field="address" header="Corporate Address" />
            <Column field="location" header="Branch Location" />
            <Column field="contact" header="Branch Contact" />
            

          </TreeTable>
        </div>
      </div>
           <div className="button-contain" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>


       <Button
        //  label="Back"
          icon="pi pi-arrow-left"
          tooltip="Back" tooltipOptions={{ position: 'bottom' }}
          className="p-button-secondary"
          onClick={() => navigate("/Corporate")}
        />

        <Button
          icon="pi pi-arrow-right"
          tooltip="Branch Entry" tooltipOptions={{ position: 'bottom' }}
          className="p-button-secondary"
          onClick={() => navigate("/Branch")}
        />
      </div>
    </div>
    
    
  );
};

export default CorporateTreeTable;

// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Button, Column, TreeTable } from './primereact-components/primeImport';
// import { useNavigate } from 'react-router-dom';

// interface Department {
//   DeptId: number;
//   CorId: number;
//   BranchId: number;
//   DeptName: string;
//   DeptCode: string;
//   DeptHead: string;
//   DeptStatus: boolean;
// }

// interface Branch {
//   BranchId: number;
//   CorId: number;
//   Location: string;
//   Contact: string;
//   CreatedOn: string;
//   Departments: Department[];

// }

// interface Corporate {
//   CorId: number;
//   CorName: string;
//   MobNo: string;
//   CorAddress: string;
//   CreatedOn: string;
//   Branches: Branch[];
//   Departments: Department[];
// }

// interface TreeNodeData {
//   CorId: number;
//   name: string;
//   mobNo: string;
//   address: string;
//   location: string;
//   contact: string;
//   code: string;
//   deptname: string;
//   head: string;
//   status: string;
// }

// interface TreeNode<T> {
//   key: string;
//   data: T;
//   children?: TreeNode<T>[];
// }

// const CorporateList = () => {
//   const [nodes, setNodes] = useState<TreeNode<TreeNodeData>[]>([]);
//   const [expandedKeys, setExpandedKeys] = useState<{ [key: string]: boolean }>({});
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.post('http://localhost:5130/Corporate_GetAll', { CorId: 0 });
//         const corporates: Corporate[] = response.data.Data.V_CorporateView;

//         const treeData: TreeNode<TreeNodeData>[] = corporates.map((corp) => {
//           // Corporate level node
//           const corpNode: TreeNode<TreeNodeData> = {
//             key: `corp-${corp.CorId}`,
//             data: {
//               CorId: corp.CorId,
//               name: corp.CorName,
//               mobNo: corp.MobNo,
//               address: corp.CorAddress,
//               location: '',
//               contact: '',
//               code: '',
//               deptname: '',
//               head: '',
//               status: ''
//             },
//             children: []
//           };

//           // Branch children
//           const branchChildren: TreeNode<TreeNodeData>[] = corp.Branches.map((branch) => ({
//             key: `branch-${branch.BranchId}`,
//             data: {
//               CorId: '',
//               name: '',
//               mobNo: '',
//               address: '',
//               location: branch.Location,
//               contact: branch.Contact,
//               code: '',
//               deptname: '',
//               head: '',
//               status: ''
//             },
//             // Department children under branch
            

          

//           // Combine branch & corporate department children
//           corpNode.children = [...branchChildren];

//           return branchNode;
//         });

//         setNodes(treeData);

//         // Recursive expand-all function
//         const expandAll = (nodes: TreeNode<any>[], expanded: any = {}) => {
//           for (let node of nodes) {
//             if (node.children && node.children.length) {
//               expanded[node.key] = true;
//               expandAll(node.children, expanded);
//             }
//           }
//           return expanded;
//         };

//         setExpandedKeys(expandAll(treeData));
//       } catch (error) {
//         console.error('Error fetching corporate data:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div>
//       <h2>Corporate Hierarchy</h2>


//       <div className="Table-container">
//         <div className="card" style={{ minWidth: '60rem' }}>
//           <TreeTable
//             value={nodes}
//             expandedKeys={expandedKeys}
//             onToggle={(e) => setExpandedKeys(e.value)}
//             tableStyle={{ minWidth: '60rem' }}
//             paginator
//             rows={5}
//             rowsPerPageOptions={[5, 10, 15, 20, 25]}
//           >
//             <Column field="CorId" header="Corporate Id" expander />
//             <Column field="name" header="Corporate Name" />
//             <Column field="mobNo" header="Mobile" />
//             <Column field="address" header="Address" />
           
//             <Column field="location" header="Branch Location" />
//             <Column field="contact" header="Branch Contact" />

//           </TreeTable>
//         </div>
//       </div>
//       <div className="button-contain" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>


//         <Button
//           // label="Back"
//           icon="pi pi-arrow-left"
//           tooltip="Back" tooltipOptions={{ position: 'bottom' }}
//           className="p-button-secondary"
//           onClick={() => navigate("/Corporate")}
//         />

//         <Button
//           icon="pi pi-arrow-right"
//           tooltip="Branch Entry" tooltipOptions={{ position: 'bottom' }}
//           className="p-button-secondary"
//           onClick={() => navigate("/Branch")}
//         />
//       </div>
//     </div>
//   );
// };

// export default CorporateList;

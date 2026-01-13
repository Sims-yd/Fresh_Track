// "use client"

// import { useState, useEffect } from "react"
// import { X, MapPin, Star, Phone, Users, Heart, Clock } from "lucide-react"
// import { donationsAPI } from "../utils/api"

// const DonationSelectionModal = ({ isOpen, onClose, product, onDonationComplete }) => {
//   const [ngos, setNgos] = useState([])
//   const [selectedNGO, setSelectedNGO] = useState(null)
//   const [donationQuantity, setDonationQuantity] = useState(10)
//   const [notes, setNotes] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [step, setStep] = useState(1) // 1: Select NGO, 2: Confirm Details

//   useEffect(() => {
//     if (isOpen) {
//       fetchNGOs()
//       // Set default quantity to 80% of available stock
//       if (product?.quantity) {
//         setDonationQuantity(Math.ceil(product.quantity * 0.8))
//       }
//     }
//   }, [isOpen, product])

//   const fetchNGOs = async () => {
//     try {
//       const response = await donationsAPI.getNGOs()
//       setNgos(response.data.ngos || [])
//     } catch (error) {
//       console.error("Failed to fetch NGOs:", error)
//     }
//   }

//   const handleNGOSelect = (ngo) => {
//     setSelectedNGO(ngo)
//     setStep(2)
//   }

//   const handleDonationSubmit = async () => {
//     if (!selectedNGO || !product) return

//     try {
//       setLoading(true)

//       const donationData = {
//         productId: product._id,
//         ngoId: selectedNGO._id,
//         quantity: donationQuantity,
//         notes: notes || `Donation of ${product.name} to ${selectedNGO.name}`,
//       }

//       const response = await donationsAPI.create(donationData)

//       // Schedule pickup
//       const pickupData = {
//         pickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
//         notes: `Scheduled pickup for ${selectedNGO.name}`,
//       }

//       await donationsAPI.schedulePickup(response.data.donation._id, pickupData)

//       const completedDonation = {
//         ...response.data.donation,
//         ngo: selectedNGO,
//         product: product,
//         estimatedMeals: donationQuantity * 2.5,
//         environmentalImpact: {
//           co2Saved: `${(donationQuantity * 2.1).toFixed(1)} kg CO2`,
//         },
//       }

//       onDonationComplete(completedDonation)
//       onClose()
//       resetModal()
//     } catch (error) {
//       console.error("Donation failed:", error)
//       alert(`❌ Donation failed: ${error.message}`)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const resetModal = () => {
//     setStep(1)
//     setSelectedNGO(null)
//     setDonationQuantity(10)
//     setNotes("")
//   }

//   const handleClose = () => {
//     onClose()
//     resetModal()
//   }

//   if (!isOpen) return null

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div>
//             <h2 className="text-2xl font-bold text-gray-900">
//               {step === 1 ? "Select NGO Partner" : "Confirm Donation"}
//             </h2>
//             <p className="text-gray-600 mt-1">
//               {step === 1
//                 ? `Choose an NGO to donate ${product?.name}`
//                 : `Review donation details for ${selectedNGO?.name}`}
//             </p>
//           </div>
//           <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full">
//             <X className="h-6 w-6" />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           {step === 1 ? (
//             // Step 1: NGO Selection
//             <div>
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Available NGO Partners</h3>
//                 <p className="text-gray-600">Select the best NGO partner for this donation</p>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {ngos.map((ngo) => (
//                   <div
//                     key={ngo._id}
//                     onClick={() => handleNGOSelect(ngo)}
//                     className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-green-300 cursor-pointer transition-all"
//                   >
//                     <div className="flex items-start justify-between mb-3">
//                       <h4 className="font-semibold text-gray-900">{ngo.name}</h4>
//                       <div className="flex items-center">
//                         <Star className="h-4 w-4 text-yellow-400 fill-current" />
//                         <span className="text-sm text-gray-600 ml-1">{ngo.rating?.average || "4.5"}</span>
//                       </div>
//                     </div>

//                     <div className="space-y-2 text-sm text-gray-600 mb-4">
//                       <div className="flex items-center">
//                         <MapPin className="h-4 w-4 mr-2" />
//                         <span>{ngo.distance} away</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Phone className="h-4 w-4 mr-2" />
//                         <span>{ngo.phone}</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Users className="h-4 w-4 mr-2" />
//                         <span>Capacity: {ngo.capacity}</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 mr-2" />
//                         <span>
//                           Last pickup:{" "}
//                           {ngo.lastDonationDate ? new Date(ngo.lastDonationDate).toLocaleDateString() : "Never"}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="mb-4">
//                       <p className="text-sm text-gray-600 mb-2">Specialties:</p>
//                       <div className="flex flex-wrap gap-1">
//                         {(ngo.acceptedCategories || []).map((category, index) => (
//                           <span
//                             key={index}
//                             className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full capitalize"
//                           >
//                             {category}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     <div className="bg-green-50 p-3 rounded-lg">
//                       <div className="flex items-center text-green-700 mb-1">
//                         <Heart className="h-4 w-4 mr-2" />
//                         <span className="font-medium">Impact Potential</span>
//                       </div>
//                       <p className="text-sm text-green-600">
//                         {ngo.donationCount || 0} donations completed • {ngo.totalQuantity || 0} units collected
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {ngos.length === 0 && (
//                 <div className="text-center py-12">
//                   <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900 mb-2">No NGO Partners Available</h3>
//                   <p className="text-gray-600">Please try again later or contact support.</p>
//                 </div>
//               )}
//             </div>
//           ) : (
//             // Step 2: Donation Confirmation
//             <div>
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                 {/* Donation Details */}
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation Details</h3>

//                   <div className="bg-gray-50 p-4 rounded-lg mb-6">
//                     <h4 className="font-medium text-gray-900 mb-2">{product?.name}</h4>
//                     <div className="space-y-2 text-sm text-gray-600">
//                       <div className="flex justify-between">
//                         <span>Category:</span>
//                         <span className="capitalize">{product?.category}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Available Quantity:</span>
//                         <span>{product?.quantity} units</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Expiry Date:</span>
//                         <span>
//                           {product?.dates?.expiry ? new Date(product.dates.expiry).toLocaleDateString() : "N/A"}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Estimated Value:</span>
//                         <span>${((product?.price?.current || 5.99) * donationQuantity).toFixed(2)}</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Donation Quantity</label>
//                       <input
//                         type="number"
//                         min="1"
//                         max={product?.quantity || 100}
//                         value={donationQuantity}
//                         onChange={(e) => setDonationQuantity(Number.parseInt(e.target.value))}
//                         className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                       />
//                       <p className="text-xs text-gray-500 mt-1">Maximum: {product?.quantity || 100} units available</p>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
//                       <textarea
//                         value={notes}
//                         onChange={(e) => setNotes(e.target.value)}
//                         rows={3}
//                         className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                         placeholder="Add any special instructions or notes..."
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* NGO Details & Impact */}
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900 mb-4">Selected NGO</h3>

//                   <div className="bg-green-50 p-4 rounded-lg mb-6">
//                     <div className="flex items-start justify-between mb-3">
//                       <h4 className="font-medium text-gray-900">{selectedNGO?.name}</h4>
//                       <div className="flex items-center">
//                         <Star className="h-4 w-4 text-yellow-400 fill-current" />
//                         <span className="text-sm text-gray-600 ml-1">{selectedNGO?.rating?.average || "4.5"}</span>
//                       </div>
//                     </div>

//                     <div className="space-y-2 text-sm text-gray-600">
//                       <div className="flex items-center">
//                         <MapPin className="h-4 w-4 mr-2" />
//                         <span>{selectedNGO?.distance} away</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Phone className="h-4 w-4 mr-2" />
//                         <span>{selectedNGO?.phone}</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="bg-blue-50 p-4 rounded-lg">
//                     <h4 className="font-medium text-blue-900 mb-3">Expected Impact</h4>
//                     <div className="space-y-2 text-sm text-blue-800">
//                       <div className="flex justify-between">
//                         <span>Estimated Meals:</span>
//                         <span className="font-medium">{Math.floor(donationQuantity * 2.5)}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>CO2 Saved:</span>
//                         <span className="font-medium">{(donationQuantity * 2.1).toFixed(1)} kg</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Tax Benefit:</span>
//                         <span className="font-medium">
//                           ${((product?.price?.current || 5.99) * donationQuantity * 0.18).toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Pickup Window:</span>
//                         <span className="font-medium">24-48 hours</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between p-6 border-t border-gray-200">
//           <div className="flex items-center space-x-4">
//             {step === 2 && (
//               <button onClick={() => setStep(1)} className="px-4 py-2 text-gray-600 hover:text-gray-800">
//                 ← Back to NGO Selection
//               </button>
//             )}
//           </div>

//           <div className="flex items-center space-x-3">
//             <button
//               onClick={handleClose}
//               className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
//             >
//               Cancel
//             </button>

//             {step === 2 && (
//               <button
//                 onClick={handleDonationSubmit}
//                 disabled={loading || !selectedNGO}
//                 className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center space-x-2"
//               >
//                 {loading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                     <span>Creating Donation...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Heart className="h-4 w-4" />
//                     <span>Confirm Donation</span>
//                   </>
//                 )}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default DonationSelectionModal


"use client"
import { useState, useEffect } from "react"
import { X, MapPin, Star, Phone, Users, Heart, Clock } from "lucide-react"
import { donationsAPI } from "../utils/api"

const DonationSelectionModal = ({ isOpen, onClose, product, onDonationComplete }) => {
  const [ngos, setNgos] = useState([])
  const [selectedNGO, setSelectedNGO] = useState(null)
  const [donationQuantity, setDonationQuantity] = useState(10)
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1) // 1: Select NGO, 2: Confirm Details

  useEffect(() => {
    if (isOpen) {
      fetchNGOs()
      // Set default quantity to 80% of available stock
      if (product?.quantity) {
        setDonationQuantity(Math.ceil(product.quantity * 0.8))
      }
    }
  }, [isOpen, product])

  const fetchNGOs = async () => {
    try {
      const response = await donationsAPI.getNGOs()
      setNgos(response.data.ngos || [])
    } catch (error) {
      console.error("Failed to fetch NGOs:", error)
    }
  }

  const handleNGOSelect = (ngo) => {
    setSelectedNGO(ngo)
    setStep(2)
  }

  const handleDonationSubmit = async () => {
    if (!selectedNGO || !product) return
    try {
      setLoading(true)
      const donationData = {
        productId: product._id,
        ngoId: selectedNGO._id,
        quantity: donationQuantity,
        notes: notes || `Donation of ${product.name} to ${selectedNGO.name}`,
      }
      const response = await donationsAPI.create(donationData)
      // Schedule pickup
      const pickupData = {
        pickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        notes: `Scheduled pickup for ${selectedNGO.name}`,
      }
      await donationsAPI.schedulePickup(response.data.donation._id, pickupData)
      const completedDonation = {
        ...response.data.donation,
        ngo: selectedNGO,
        product: product,
        estimatedMeals: donationQuantity * 2.5,
        environmentalImpact: {
          co2Saved: `${(donationQuantity * 2.1).toFixed(1)} kg CO2`,
        },
      }
      onDonationComplete(completedDonation)
      onClose()
      resetModal()
    } catch (error) {
      console.error("Donation failed:", error)
      alert(`❌ Donation failed: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const resetModal = () => {
    setStep(1)
    setSelectedNGO(null)
    setDonationQuantity(10)
    setNotes("")
  }

  const handleClose = () => {
    onClose()
    resetModal()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {step === 1 ? "Select NGO Partner" : "Confirm Donation"}
            </h2>
            <p className="text-gray-600 mt-1">
              {step === 1
                ? `Choose an NGO to donate ${product?.name}`
                : `Review donation details for ${selectedNGO?.name}`}
            </p>
          </div>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6">
          {step === 1 ? (
            // Step 1: NGO Selection
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Available NGO Partners</h3>
                <p className="text-gray-600">Select the best NGO partner for this donation</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ngos.map((ngo) => (
                  <div
                    key={ngo._id}
                    onClick={() => handleNGOSelect(ngo)}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-green-300 cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{ngo.name}</h4>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{ngo.rating?.average || "4.5"}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{ngo.distance} away</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        <span>{ngo.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        <span>Capacity: {ngo.capacity}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>
                          Last pickup:{" "}
                          {ngo.lastDonationDate ? new Date(ngo.lastDonationDate).toLocaleDateString() : "Never"}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {(ngo.acceptedCategories || []).map((category, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full capitalize"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="flex items-center text-green-700 mb-1">
                        <Heart className="h-4 w-4 mr-2" />
                        <span className="font-medium">Impact Potential</span>
                      </div>
                      <p className="text-sm text-green-600">
                        {ngo.donationCount || 0} donations completed • {ngo.totalQuantity || 0} units collected
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {ngos.length === 0 && (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No NGO Partners Available</h3>
                  <p className="text-gray-600">Please try again later or contact support.</p>
                </div>
              )}
            </div>
          ) : (
            // Step 2: Donation Confirmation
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Donation Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation Details</h3>
                  
                  <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <h4 className="font-medium text-gray-900 mb-2">{product?.name}</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Category:</span>
                        <span className="capitalize">{product?.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Available Quantity:</span>
                        <span>{product?.quantity} units</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Expiry Date:</span>
                        <span>
                          {product?.dates?.expiry ? new Date(product.dates.expiry).toLocaleDateString() : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Value:</span>
                        <span>${((product?.price?.current || 5.99) * donationQuantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Donation Quantity</label>
                      <input
                        type="number"
                        min="1"
                        max={product?.quantity || 100}
                        value={donationQuantity}
                        onChange={(e) => setDonationQuantity(Number.parseInt(e.target.value))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                      <p className="text-xs text-gray-500 mt-1">Maximum: {product?.quantity || 100} units available</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Add any special instructions or notes..."
                      />
                    </div>
                  </div>
                </div>
                
                {/* NGO Details & Impact */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Selected NGO</h3>
                  
                  <div className="bg-green-50 p-4 rounded-lg mb-6">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{selectedNGO?.name}</h4>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{selectedNGO?.rating?.average || "4.5"}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{selectedNGO?.distance} away</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        <span>{selectedNGO?.phone}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-3">Expected Impact</h4>
                    <div className="space-y-2 text-sm text-blue-800">
                      <div className="flex justify-between">
                        <span>Estimated Meals:</span>
                        <span className="font-medium">{Math.floor(donationQuantity * 2.5)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>CO2 Saved:</span>
                        <span className="font-medium">{(donationQuantity * 2.1).toFixed(1)} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Benefit:</span>
                        <span className="font-medium">
                          ${((product?.price?.current || 5.99) * donationQuantity * 0.18).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pickup Window:</span>
                        <span className="font-medium">24-48 hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <div className="flex items-center space-x-4">
            {step === 2 && (
              <button onClick={() => setStep(1)} className="px-4 py-2 text-gray-600 hover:text-gray-800">
                ← Back to NGO Selection
              </button>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            
            {step === 2 && (
              <button
                onClick={handleDonationSubmit}
                disabled={loading || !selectedNGO}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Creating Donation...</span>
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4" />
                    <span>Confirm Donation</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DonationSelectionModal
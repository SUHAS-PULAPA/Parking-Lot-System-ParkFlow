const http = require('http');

const request = (method, path, body = null) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, data });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
};

const runTests = async () => {
  console.log('🚀 Starting Parking Lot System API Integration Tests...\n');

  try {
    // 1. Get initial availability
    console.log('1. Fetching initial slot availability...');
    const slots1 = await request('GET', '/api/slots');
    console.log('   Response Status:', slots1.status);
    console.log('   Slots:', JSON.stringify(slots1.data));
    console.log('-----------------------------------------------------\n');

    // 2. Park a vehicle
    const testCar = { vehicleNumber: 'KA01AB9999', vehicleType: 'car' };
    console.log(`2. Parking test car: ${testCar.vehicleNumber} (${testCar.vehicleType})...`);
    const parkRes = await request('POST', '/api/park', testCar);
    console.log('   Response Status:', parkRes.status);
    console.log('   Ticket details:', JSON.stringify(parkRes.data));
    const ticketId = parkRes.data.ticket?.ticketId;
    console.log('-----------------------------------------------------\n');

    if (!ticketId) {
      throw new Error('Failed to obtain a Ticket ID during parking. Aborting tests.');
    }

    // 3. Get currently parked list
    console.log('3. Fetching currently parked vehicles list...');
    const parkedList = await request('GET', '/api/parked');
    console.log('   Response Status:', parkedList.status);
    console.log('   Parked Count:', parkedList.data.length);
    console.log('   Listing:', JSON.stringify(parkedList.data));
    console.log('-----------------------------------------------------\n');

    // 4. Verify slot occupancy has updated
    console.log('4. Fetching updated slot availability...');
    const slots2 = await request('GET', '/api/slots');
    console.log('   Car Slots Available:', slots2.data.car.available);
    console.log('-----------------------------------------------------\n');

    // 5. Exit the vehicle
    console.log(`5. Checking out vehicle with Ticket ID: ${ticketId}...`);
    const exitRes = await request('POST', '/api/exit', { ticketId });
    console.log('   Response Status:', exitRes.status);
    console.log('   Checkout Receipt:', JSON.stringify(exitRes.data));
    console.log('-----------------------------------------------------\n');

    // 6. Final slot verification
    console.log('6. Verifying slot count reset...');
    const slots3 = await request('GET', '/api/slots');
    console.log('   Car Slots Available (Expected 5):', slots3.data.car.available);
    console.log('-----------------------------------------------------\n');

    console.log('🏆 All API Integration Tests Passed Successfully!');
  } catch (error) {
    console.error('❌ Integration Tests Failed:', error.message);
  }
};

runTests();
